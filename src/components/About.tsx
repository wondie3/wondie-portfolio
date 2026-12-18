import Section from "./Section";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import { personal } from "../data/personal";
import { aboutBio, aboutRole, aboutFacts } from "../data/about";

export default function About() {
  return (
    <Section id="about" index="02" eyebrow="About" title="About me" intensity={0.5} focus={[0.15, 0.6]}>
      <div className="two-col about-grid">
        <Reveal>
          {aboutBio.map((para, i) => (
            <p key={para} className={i === 0 ? "prose lead" : "prose"}>
              {para}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <aside className="glass profile-card" aria-label="Profile summary">
            <div className="pc-head">
              <div className="pc-avatar">
                <b aria-hidden="true">{personal.firstName.charAt(0)}</b>
                <SafeImage src={personal.photo} alt={personal.photoAlt} sizes="64px" className="photo-img" />
              </div>
              <div>
                <p className="pc-name">{personal.name}</p>
                <p className="pc-role">{aboutRole}</p>
              </div>
            </div>
            <dl className="pc-facts">
              {aboutFacts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {f.chips && (
                      <ul className="chips">
                        {f.chips.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
