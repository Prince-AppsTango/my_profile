import { Github, Linkedin, Menu, X } from "lucide-react";
import { memo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "../data/site";
import { scrollableVersions } from "../data/versions";
import {
  useReleaseActions,
  useReleaseChapter,
  useReleaseSession,
} from "../hooks/useRelease";
import { Wordmark } from "./Wordmark";

const ActiveReleaseLabel = memo(function ActiveReleaseLabel() {
  const { activeVersionId } = useReleaseChapter();
  const { railActive } = useReleaseSession();
  const active = scrollableVersions.find((v) => v.id === activeVersionId);

  if (!railActive || !active) return null;

  return (
    <p className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mute lg:block">
      <span className="text-volt">{active.label}</span>
      <span className="mx-2 text-line">/</span>
      {active.title}
    </p>
  );
});

/**
 * Release chrome header — replaces legacy Navbar language.
 * Version navigation lives in VersionRail; this holds wordmark + socials.
 */
export const ReleaseHeader = memo(function ReleaseHeader() {
  const { bootComplete } = useReleaseSession();
  const { scrollToHref, openPalette } = useReleaseActions();
  const [open, setOpen] = useState(false);

  if (!bootComplete) return null;

  return (
    <header className="release-chrome fixed top-0 right-0 left-0 z-50 border-b border-line/80 bg-ink/85 px-6 py-4 backdrop-blur-sm md:left-[13.5rem]">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-6">
          <Wordmark />
          <ActiveReleaseLabel />
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-mute transition-colors hover:text-volt"
          >
            <Github size={18} />
          </a>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-mute transition-colors hover:text-volt"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={site.cvPath}
            download={site.cvDownloadName}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute transition-colors hover:text-volt"
          >
            CV
          </a>
        </div>

        <button
          type="button"
          className="text-mute transition-colors hover:text-paper md:hidden"
          aria-expanded={open}
          aria-controls="release-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="release-mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-ink md:hidden"
          >
            <div className="flex flex-col gap-3 p-6 pb-24">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openPalette();
                }}
                className="text-left font-mono text-xs uppercase tracking-[0.16em] text-volt"
              >
                Open release index
              </button>
              {scrollableVersions.map((v) => (
                <a
                  key={v.id}
                  href={v.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    scrollToHref(v.href);
                  }}
                  className="font-display text-lg text-paper"
                >
                  <span className="font-mono text-xs text-mute">{v.label}</span>
                  <span className="ml-3">{v.title}</span>
                </a>
              ))}
              <div className="mt-4 flex gap-6 border-t border-line pt-4">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-mute hover:text-volt"
                >
                  <Github size={20} />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-mute hover:text-volt"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});
