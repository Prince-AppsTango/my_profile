import { ReleaseMeta } from "../ui/ReleaseMeta";

export function VNextBridge() {
  return (
    <section
      id="vnext"
      data-release-chapter="vNext"
      className="release-chapter section-pad border-t border-line"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div data-reveal>
            <ReleaseMeta
              version="vNext"
              title="In Development"
              note="AI, Kotlin Multiplatform, backend systems"
            />
          </div>
          <h2
            data-reveal
            className="mt-6 font-display text-4xl font-bold tracking-tight text-paper md:text-6xl"
          >
            In Development
          </h2>
        </div>
        <p
          data-reveal
          className="max-w-md text-mute lg:col-span-5 lg:col-start-8 lg:pt-20"
        >
          The next chapter is already forming around AI-assisted products, Kotlin
          Multiplatform exploration, and deeper backend systems work that extends
          beyond client apps.
        </p>
      </div>
    </section>
  );
}
