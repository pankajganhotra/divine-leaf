import Landing from "@/components/Landing";
import cms from "@/lib/cms";

export default function Page() {
  return <Landing canPayOnline={cms.payOnline} />;
}
