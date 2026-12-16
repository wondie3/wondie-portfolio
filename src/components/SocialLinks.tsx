import SocialIcon from "./SocialIcon";
import { socials, type SocialKey } from "../data/socials";

/** Small logo links, e.g. GitHub and LinkedIn in the hero. */
export default function SocialLinks({ keys, className }: { keys: SocialKey[]; className?: string }) {
  const list = socials.filter((s) => keys.includes(s.key));
  return (
    <div className={className}>
      {list.map((s) => (
        <a key={s.key} className="hero-social-link" href={s.href} target="_blank" rel="noopener noreferrer">
          <SocialIcon name={s.key} />
          {s.label}
        </a>
      ))}
    </div>
  );
}
