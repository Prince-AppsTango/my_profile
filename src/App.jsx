import { SmoothScrollProvider } from "./providers/SmoothScrollProvider";
import { MotionProvider } from "./providers/MotionProvider";
import { ReleaseProvider } from "./providers/ReleaseProvider";
import { SkipLink } from "./chrome/SkipLink";
import { ProgressRelease } from "./chrome/ProgressRelease";
import { ReleaseHeader } from "./chrome/ReleaseHeader";
import { VersionRail } from "./chrome/VersionRail";
import { ReleasePalette } from "./chrome/ReleasePalette";
import { BootSequence } from "./chapters/BootSequence";
import { ReleaseExperience } from "./experience/ReleaseExperience";
import { VNextBridge } from "./chapters/VNextBridge";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ScrollToTop from "./components/ui/ScrollToTop";
import ChatBot from "./components/ChatBot";
import { SystemBlueprint } from "./experience/SystemBlueprint";
import { site } from "./data/site";

function App() {
  return (
    <MotionProvider>
      <SmoothScrollProvider>
        <ReleaseProvider>
          <div className="relative min-h-screen bg-ink text-paper">
            <SkipLink />
            <SystemBlueprint />
            <BootSequence />
            <ReleaseExperience />
            <ProgressRelease />
            <ReleaseHeader />
            <VersionRail />
            <ReleasePalette />

            <main id="main" className="release-main relative z-10 pb-16 md:pb-0">
              {/* Phase 1 bridge — narrative order; chapters remapped in Phase 2 */}
              <About />
              <Hero />
              <Skills />
              <Projects />
              <Experience />
              <VNextBridge />
              <Contact />
            </main>

            <ScrollToTop />
            <ChatBot />

            <footer className="border-t border-line bg-ink py-10 pb-24 text-center md:pb-10 md:pl-[13.5rem]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt">
                Prince — Release Notes
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-mute">
                © {new Date().getFullYear()} {site.name}. All rights reserved.
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute/70">
                Engineering history · versioned in public
              </p>
            </footer>
          </div>
        </ReleaseProvider>
      </SmoothScrollProvider>
    </MotionProvider>
  );
}

export default App;
