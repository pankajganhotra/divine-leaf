"use client";
import { useMemo, useState } from "react";
import { PRODUCT } from "@/lib/product";

const FIELDS = ["leaf", "paste", "brown", "gold"];

function addMinutes(hhmm, mins) {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + mins;
  const day = Math.floor(total / 1440);
  const t = ((total % 1440) + 1440) % 1440;
  return { h: Math.floor(t / 60), m: t % 60, day };
}

function fmt({ h, m, day }) {
  const ap = h >= 12 ? "pm" : "am";
  const hh = h % 12 === 0 ? 12 : h % 12;
  const time = m === 0 ? `${hh} ${ap}` : `${hh}:${String(m).padStart(2, "0")} ${ap}`;
  return day > 0 ? `${time} tomorrow` : time;
}

/* Times follow the label: soak 3–4 h, apply ~20 min, leave 1–2 h. */
function plan(start) {
  const ready = addMinutes(start, 3 * 60);
  const readyLate = addMinutes(start, 4 * 60);
  const covered = addMinutes(start, 4 * 60 + 20);
  const rinseSoft = addMinutes(start, 5 * 60 + 20);
  const rinseDeep = addMinutes(start, 6 * 60 + 20);
  return {
    rows: [
      { what: "Patch test, while it soaks", when: `${fmt(addMinutes(start, 30))}` },
      { what: "Paste is ready", when: `${fmt(ready)} to ${fmt(readyLate)}` },
      { what: "Hair fully covered", when: fmt(covered) },
      { what: "Rinse for a soft golden brown", when: fmt(rinseSoft) },
      { what: "Rinse for a deeper colour", when: fmt(rinseDeep) },
      { what: "Oil, then shampoo", when: "the next day" },
    ],
    late: rinseDeep.day > 0 || rinseDeep.h >= 22,
  };
}

export default function Ritual() {
  const [start, setStart] = useState("10:00");
  const result = useMemo(() => plan(/^\d{2}:\d{2}$/.test(start) ? start : "10:00"), [start]);

  return (
    <section className="ritual" id="ritual" data-field="bone" aria-labelledby="ritual-title">
      <div className="ritual-stage">
        <h2 id="ritual-title" className="h2 ritual-title" data-reveal>An afternoon, start to rinse</h2>
        <ol className="ritual-steps">
          {PRODUCT.ritual.map((s, i) => (
            <li key={s.title} className={`step step-${i + 1}`} data-reveal>
              <div className={`step-tile f-${FIELDS[i]}`} aria-hidden="true">
                <span className="step-time">{s.time}</span>
              </div>
              <h3 className="step-name">{s.title} <span className="sr-only">({s.time})</span></h3>
              <p className="step-desc">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="planner" data-reveal>
        <div className="planner-in">
          <h3 className="h3">Plan your afternoon</h3>
          <label className="planner-label" htmlFor="soak-start">I will start soaking at</label>
          <input
            id="soak-start"
            className="planner-time"
            type="time"
            value={start}
            step="900"
            onChange={(e) => setStart(e.target.value)}
          />
        </div>
        <dl className="planner-out" aria-live="polite">
          {result.rows.map((r) => (
            <div key={r.what} className="planner-row">
              <dt>{r.what}</dt>
              <dd>{r.when}</dd>
            </div>
          ))}
        </dl>
        {result.late && (
          <p className="planner-note">That rinse runs late into the night. Starting a couple of hours earlier leaves the evening free.</p>
        )}
      </div>
    </section>
  );
}
