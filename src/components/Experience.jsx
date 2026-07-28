import { education, experiences } from "../data/experience";
import { ReleaseMeta } from "../ui/ReleaseMeta";

const Experience = () => {
  return (
    <section
      id="experience"
      data-release-chapter="v5.0"
      className="release-chapter section-pad border-t border-line"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-reveal>
              <ReleaseMeta
                version="v5.0"
                title="Senior Release"
                note="Leadership, mentoring, product ownership"
              />
            </div>
            <h2 data-reveal className="mt-6 font-display text-4xl font-bold md:text-6xl">
              Senior chapter
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-mute lg:col-span-4 lg:col-start-9 lg:pt-16"
          >
            The engineer is no longer measured only by features shipped, but by
            how teams move faster, products stay reliable, and ownership extends
            from code to direction.
          </p>
        </div>

        <div className="mt-16 max-w-3xl space-y-16 lg:ml-[8%]">
          {experiences.map((exp) => (
            <article key={exp.id} data-reveal className="border-l border-line pl-8">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.16em] text-volt">
                Released {exp.period}
              </p>
              <h3 className="font-display text-2xl text-paper md:text-3xl">
                {exp.role}
              </h3>
              <p className="mt-1 text-mute">{exp.company}</p>
              <p className="mt-6 leading-relaxed text-mute">{exp.description}</p>

              <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                Upgrade path
              </p>
              <ol className="mt-4 space-y-6">
                {exp.journey.map((step, index) => (
                  <li key={step.id} className="flex gap-4">
                    <span className="font-mono text-sm text-volt">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-lg text-paper">
                        {step.label}
                      </p>
                      <p className="mt-1 text-sm text-mute">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-24 max-w-2xl lg:ml-auto">
          <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-mute">
            Prior versions
          </h3>
          <p className="mb-8 font-display text-3xl font-bold">Foundational builds</p>
          <ul className="space-y-8">
            {education.map((edu) => (
              <li key={edu.id} className="border-t border-line pt-6">
                <p className="font-mono text-xs text-mute">{edu.year}</p>
                <p className="mt-2 font-display text-xl text-paper">
                  {edu.degree}
                </p>
                <p className="text-mute">{edu.school}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
