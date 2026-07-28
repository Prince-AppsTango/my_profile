import { aboutBeats } from "../data/about";
import { site } from "../data/site";
import { ReleaseMeta } from "../ui/ReleaseMeta";

const About = () => {
  return (
    <section
      id="about"
      data-release-chapter="v1.0"
      className="release-chapter section-pad border-t border-line"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div data-reveal>
              <ReleaseMeta
                version="v1.0"
                title="First Commit"
                note="Learning programming, foundations, curiosity"
              />
            </div>
            <h2
              data-reveal-line
              className="mt-6 font-display text-4xl font-bold tracking-tight text-paper md:text-6xl"
            >
              {site.name}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p
              data-reveal
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute"
            >
              Origin log
            </p>
            <p data-reveal className="mt-4 max-w-md text-mute">
              Before the products, frameworks, and architecture, there was a
              long stretch of learning how software works and why building it felt
              worth pursuing.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-12">
          {aboutBeats.map((beat, index) => {
            const span =
              index === 0
                ? "md:col-span-7"
                : index === 1
                  ? "md:col-span-5"
                  : index === 2
                    ? "md:col-span-5"
                    : "md:col-span-7";
            return (
              <article
                key={beat.id}
                data-changelog-item
                className={`border-t border-line/50 pt-8 md:pt-10 ${span}`}
              >
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-volt">
                  {beat.label}
                </p>
                <p className="font-display text-2xl leading-snug text-paper md:text-3xl">
                  {beat.statement}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
