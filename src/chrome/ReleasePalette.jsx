import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { shortcuts } from "../data/shortcuts";
import {
  useReleaseActions,
  useReleaseSession,
} from "../hooks/useRelease";

function PalettePanel({ onClose, scrollToHref, replayBoot }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = shortcuts.filter((s) => s.id !== "palette");
    if (!q) return items;
    return items.filter(
      (s) =>
        s.label.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q),
    );
  }, [query]);

  const safeIndex = Math.min(index, Math.max(filtered.length - 1, 0));

  useEffect(() => {
    const t = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(t);
  }, []);

  const runCommand = (item) => {
    if (!item) return;
    if (item.action === "replay-boot") {
      onClose();
      replayBoot();
      return;
    }
    if (item.href) {
      scrollToHref(item.href);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(filtered[safeIndex]);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-start justify-center bg-ink/80 px-4 pt-[15vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Release index"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg border border-line bg-surface"
      >
        <div className="border-b border-line px-4 py-3">
          <label htmlFor="release-palette-input" className="sr-only">
            Search release index
          </label>
          <input
            id="release-palette-input"
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to version…"
            className="w-full bg-transparent font-mono text-sm text-paper placeholder:text-mute focus:outline-none"
          />
        </div>
        <ul className="max-h-72 overflow-y-auto py-2" role="listbox">
          {filtered.length === 0 && (
            <li className="px-4 py-3 font-mono text-xs text-mute">No matches</li>
          )}
          {filtered.map((item, i) => (
            <li key={item.id} role="option" aria-selected={i === safeIndex}>
              <button
                type="button"
                onMouseEnter={() => setIndex(i)}
                onClick={() => runCommand(item)}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors ${
                  i === safeIndex
                    ? "bg-ink text-volt"
                    : "text-paper hover:bg-ink/60"
                }`}
              >
                <span className="font-mono text-xs tracking-wide">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
                  {item.group}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
          Esc close · ↑↓ navigate · Enter open
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ReleasePalette() {
  const { paletteOpen } = useReleaseSession();
  const { closePalette, scrollToHref, replayBoot } = useReleaseActions();

  return (
    <AnimatePresence>
      {paletteOpen ? (
        <PalettePanel
          key="release-palette"
          onClose={closePalette}
          scrollToHref={scrollToHref}
          replayBoot={replayBoot}
        />
      ) : null}
    </AnimatePresence>
  );
}
