import Reveal from "./Reveal";
import SocialIcon from "./SocialIcon";
import { socials } from "../data/socials";

/** "Connect with me" strip between the Contact section and the footer. */
export default function ConnectStrip() {
  return (
    <section className="connect" aria-labelledby="connect-title">
      <Reveal>
        <h2 id="connect-title" className="connect-title">
          Connect with me
        </h2>
        <ul className="connect-list">
          {socials.map((s) => (
            <li key={s.key}>
              <a className="connect-link" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label}: ${s.handle}`}>
                <SocialIcon name={s.key} />
                <span>
                  <b>{s.label}</b>
                  <small>{s.handle}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
