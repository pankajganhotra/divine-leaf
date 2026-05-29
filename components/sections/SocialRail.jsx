import { Icon } from "@/components/Icon";
import { SOCIALS } from "@/lib/product";

export default function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Social media links">
      <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram"><Icon.Instagram /></a>
      <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Like on Facebook"><Icon.Facebook /></a>
      <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Subscribe on YouTube"><Icon.YouTube /></a>
    </aside>
  );
}
