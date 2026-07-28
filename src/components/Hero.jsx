import { memo } from "react";
import Button from "./ui/Button";
import { ArrowRight, Download } from "lucide-react";
import { site } from "../data/site";
import { ReleaseMeta } from "../ui/ReleaseMeta";
import { useReleaseActions } from "../hooks/useRelease";

const Hero = memo(function Hero() {
  const { navigateToVersion } = useReleaseActions();

  return (
    <section
      id="hero"
      data-release-chapter="v2.0"
      className="release-chapter relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <div
        aria-hidden
        className="grain-overlay absolute inset-0 -z-10 opacity-[0.12]"
      />
      <p
        aria-hidden
        className="pointer-events-none absolute right-[-4%] top-[18%] hidden select-none font-display text-[clamp(5rem,18vw,14rem)] font-bold leading-none tracking-[-0.06em] text-paper/[0.035] md:block"
      >
        NOTES
      </p>

      <div className="mx-auto grid w-full max-w-7xl items-end gap-10 px-6 pb-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:col-start-1">
          <div data-reveal>
            <ReleaseMeta
              version="v2.0"
              title="Mobile Runtime"
              note="First Flutter and React Native apps"
            />
          </div>

          <h1 className="mt-8 font-display text-[clamp(3.75rem,13vw,8.75rem)] font-bold leading-[0.86] tracking-[-0.045em] text-paper">
            <span data-reveal-line className="block">
              {site.shortName}
            </span>
            <span data-reveal-line className="mt-1 block text-volt">
              .release
            </span>
          </h1>

          <p
            data-reveal
            className="mt-8 max-w-md text-lg leading-relaxed text-mute md:text-xl"
          >
            Early career momentum came from mobile: first Flutter and React Native
            apps, first production users, and the first real lessons in shipping
            software that had to work outside a tutorial.
          </p>

          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Button type="button" onClick={() => navigateToVersion("v4.0")}>
              Read the changelog <ArrowRight size={18} />
            </Button>
            <Button
              as="a"
              href={site.cvPath}
              download={site.cvDownloadName}
              variant="outline"
            >
              Download build <Download size={18} />
            </Button>
          </div>
        </div>

        <aside
          data-reveal
          className="border-t border-line pt-6 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            Build artifact
          </p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-paper">
            Junior developer shipping the first mobile builds in production.
          </p>
          <ul className="mt-8 space-y-3 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
            <li className="flex justify-between gap-4 border-b border-line pb-3">
              <span>Channel</span>
              <span className="text-volt">Early access</span>
            </li>
            <li className="flex justify-between gap-4 border-b border-line pb-3">
              <span>Platforms</span>
              <span className="text-paper">Flutter · React Native</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Status</span>
              <span className="text-paper">First apps live</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
});

export default Hero;
