import { memo } from "react";
import { site } from "../data/site";
import { useReleaseActions } from "../hooks/useRelease";
import { cn } from "../lib/cn";

export const Wordmark = memo(function Wordmark({ className }) {
  const { openPalette } = useReleaseActions();

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <div className="flex items-baseline gap-3">
        <a
          href="#main"
          className="font-display text-lg font-bold tracking-tight text-paper md:text-xl"
        >
          {site.shortName.toLowerCase()}
          <span className="text-mute">.release</span>
        </a>
        <button
          type="button"
          onClick={openPalette}
          className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mute transition-colors hover:text-volt md:inline-flex"
          aria-label="Open release index (Control or Command K)"
        >
          ⌘K
        </button>
      </div>
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-mute">
        Release Notes
      </p>
    </div>
  );
});
