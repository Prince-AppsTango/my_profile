import { skillGroups } from "../data/skills";
import { ReleaseMeta } from "../ui/ReleaseMeta";

const Skills = () => {
  return (
    <section
      id="skills"
      data-release-chapter="v3.0"
      className="release-chapter section-pad border-t border-line"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div data-reveal>
              <ReleaseMeta
                version="v3.0"
                title="Cross-Platform"
                note="Production apps, Firebase, APIs, architecture"
              />
            </div>
            <h2 data-reveal className="mt-6 font-display text-4xl font-bold md:text-6xl">
              Cross-platform stack
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-mute lg:col-span-4 lg:col-start-9 lg:pt-14"
          >
            This is the chapter where isolated app work became systems thinking:
            mobile clients, APIs, realtime flows, Firebase services, and patterns
            that made multiple products easier to ship and maintain.
          </p>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          {skillGroups.map((group, index) => {
            const span =
              index % 2 === 0 ? "md:col-span-7" : "md:col-span-5 md:col-start-8";
            return (
              <div key={group.category} data-reveal className={span}>
                <h3 className="mb-6 border-b border-line pb-3 font-mono text-xs uppercase tracking-[0.16em] text-mute">
                  {group.category}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-display text-lg text-paper md:text-xl"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
