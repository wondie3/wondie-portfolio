import Section from "./Section";
import Reveal from "./Reveal";
import { skillGroups, type Skill } from "../data/skills";
import { iconUrl } from "../lib/icons";

function Badge({ s }: { s: Skill }) {
  const url = s.icon ? iconUrl("skills", s.icon) : undefined;
  return (
    <li className={s.dark ? "sk sk-dark" : "sk"} style={{ backgroundColor: s.color }}>
      {url && <span className="ic-mask" aria-hidden="true" style={{ WebkitMaskImage: `url(${url})`, maskImage: `url(${url})` }} />}
      <span>{s.name}</span>
      {s.note && <em className="sk-note">{s.note}</em>}
    </li>
  );
}

export default function Skills() {
  return (
    <Section id="skills" index="03" eyebrow="Toolkit" title="Skills & technologies" intensity={0.6} focus={[0.85, 0.5]}>
      <Reveal>
        <div className="glass stack">
          {skillGroups.map((g) => (
            <section key={g.title} className="stack-group" aria-label={g.title}>
              <h3>{g.title}</h3>
              <ul className="sk-list">
                {g.items.map((s) => (
                  <Badge key={s.name} s={s} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
