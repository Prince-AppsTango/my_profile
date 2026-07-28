import { cn } from "../lib/cn";

/**
 * Shared release-note eyebrow — Design Bible version grammar.
 */
export function ReleaseMeta({
  version,
  title,
  note,
  className,
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">
        {version}
        {title ? <span className="text-mute"> · {title}</span> : null}
      </p>
      {note ? (
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          {note}
        </p>
      ) : null}
    </div>
  );
}
