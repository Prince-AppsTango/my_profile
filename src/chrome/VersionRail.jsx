import { motion, AnimatePresence } from "framer-motion";
import { scrollableVersions } from "../data/versions";
import { useRelease } from "../hooks/useRelease";
import { cn } from "../lib/cn";

function statusFor(version, { isActive, isUnlocked }) {
  if (isActive) return { label: "Active", tone: "volt" };
  if (isUnlocked) return { label: "Installed", tone: "mute" };
  return { label: "Available", tone: "mute" };
}

/**
 * Version Rail — every entry is a live button. No dead links.
 */
export function VersionRail() {
  const {
    activeVersionId,
    unlockedVersions,
    navigateToVersion,
    bootComplete,
    railActive,
    chapterProgress,
  } = useRelease();

  const active = scrollableVersions.find((v) => v.id === activeVersionId);

  if (!bootComplete || !railActive) return null;

  return (
    <>
      <nav
        aria-label="Release versions"
        className="release-chrome fixed top-0 bottom-0 left-0 z-[60] hidden w-[13.5rem] pt-[4.25rem] md:block"
      >
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-full flex-col border-r border-line/80 bg-ink/55 px-3 py-5 backdrop-blur-[2px]"
        >
          <div className="mb-5 shrink-0 px-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-mute">
              Release index
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-volt/80">
              prince.release
            </p>
          </div>

          <ul className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-0.5 [scrollbar-width:none]">
            {scrollableVersions.map((version) => {
              const isActive = activeVersionId === version.id;
              const isUnlocked = unlockedVersions.has(version.id);
              const progress = isActive
                ? chapterProgress
                : isUnlocked
                  ? 1
                  : 0;
              const status = statusFor(version, { isActive, isUnlocked });

              return (
                <li key={version.id}>
                  <button
                    type="button"
                    onClick={() => navigateToVersion(version.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "w-full rounded-sm border border-transparent px-2 py-2.5 text-left transition-colors duration-200",
                      isActive && "border-line bg-surface/60",
                      !isActive && "hover:border-line/50 hover:bg-surface/30",
                      !isUnlocked && !isActive && "opacity-75",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-[10px] uppercase tracking-[0.14em]",
                          isActive ? "text-volt" : "text-mute",
                        )}
                      >
                        {version.label}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[8px] uppercase tracking-[0.14em]",
                          status.tone === "volt" ? "text-volt" : "text-mute",
                        )}
                      >
                        {status.label}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 font-display text-[13px] leading-tight tracking-tight",
                        isActive ? "text-paper" : "text-paper/70",
                      )}
                    >
                      {version.title}
                    </p>
                    <p className="mt-1 line-clamp-2 font-mono text-[9px] leading-relaxed tracking-wide text-mute">
                      {version.description}
                    </p>
                    <div className="mt-2.5 h-px w-full overflow-hidden bg-line/80">
                      <motion.div
                        className="h-px origin-left bg-volt"
                        initial={false}
                        animate={{ scaleX: progress }}
                        transition={{
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "left center" }}
                      />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 shrink-0 border-t border-line px-1 pt-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-mute">
              System status
            </p>
            <ul className="mt-2 space-y-1 font-mono text-[9px] tracking-wide text-mute">
              <li className="flex justify-between gap-2">
                <span>Engine</span>
                <span className="text-volt">Online</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Graph</span>
                <span className="text-paper/70">Synced</span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Release</span>
                <span className="text-paper/70">
                  {active ? active.label : "—"}
                </span>
              </li>
            </ul>
            <AnimatePresence mode="wait">
              {active ? (
                <motion.p
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 font-mono text-[8px] uppercase tracking-[0.14em] text-mute"
                >
                  {Math.round(chapterProgress * 100)}% of chapter
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.div>
      </nav>

      <nav
        aria-label="Release versions"
        className="release-chrome fixed bottom-0 left-0 right-0 z-[60] border-t border-line bg-ink/95 md:hidden"
      >
        <ul className="flex gap-1 overflow-x-auto px-3 py-3 [scrollbar-width:none]">
          {scrollableVersions.map((version) => {
            const isActive = activeVersionId === version.id;
            const isUnlocked = unlockedVersions.has(version.id);
            return (
              <li key={version.id} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => navigateToVersion(version.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative block px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em]",
                    isActive && "text-volt",
                    isUnlocked && !isActive && "text-paper/70",
                    !isUnlocked && !isActive && "text-mute/55",
                  )}
                >
                  {version.label}
                  {isActive ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-volt" />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
