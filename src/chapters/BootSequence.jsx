import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { site } from "../data/site";
import {
  useReleaseActions,
  useReleaseSession,
} from "../hooks/useRelease";
import { useReducedMotion } from "../hooks/useReducedMotion";

const BOOT_STEPS = [
  { id: "kernel", label: "kernel", ready: "initialized" },
  { id: "manifest", label: "release manifest", ready: "loaded" },
  { id: "history", label: "engineering history", ready: "mounted" },
  { id: "integrity", label: "build integrity", ready: "verified" },
];

/**
 * Fresh instance per bootKey — guarantees replay remounts with live refs.
 */
function BootSequenceRun({ bootKey, onComplete, reduced }) {
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const headerRef = useRef(null);
  const progressWrapRef = useRef(null);
  const progressRef = useRef(null);
  const progressLabelRef = useRef(null);
  const stepsRef = useRef([]);
  const statusRefs = useRef([]);
  const brandRef = useRef(null);
  const subRef = useRef(null);
  const stampRef = useRef(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    document.body.style.overflow = "hidden";

    if (reduced) {
      onComplete();
      setDone(true);
      document.body.style.overflow = "";
      return undefined;
    }

    const root = rootRef.current;
    if (!root) return undefined;

    const steps = stepsRef.current.filter(Boolean);
    const statuses = statusRefs.current.filter(Boolean);

    const ctx = gsap.context(() => {
      gsap.set(headerRef.current, { opacity: 0, y: 8 });
      gsap.set(steps, { opacity: 0, y: 6 });
      gsap.set(progressWrapRef.current, { opacity: 0 });
      gsap.set(progressRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
        force3D: true,
      });
      gsap.set([brandRef.current, subRef.current, stampRef.current], {
        opacity: 0,
        y: 10,
        force3D: true,
      });
      gsap.set([rootRef.current, panelRef.current], {
        opacity: 1,
        y: 0,
        force3D: true,
      });
      statuses.forEach((el) => {
        el.textContent = "waiting";
      });
      if (progressLabelRef.current) {
        progressLabelRef.current.textContent = "0%";
      }

      const progressObj = { value: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "power2.out", force3D: true },
      });

      tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.12 });

      tl.to(
        steps,
        {
          opacity: 1,
          y: 0,
          duration: 0.14,
          stagger: 0.04,
          onStart: () => {
            statuses.forEach((el) => {
              el.textContent = "installing…";
            });
          },
          onComplete: () => {
            statuses.forEach((el, i) => {
              el.textContent = BOOT_STEPS[i]?.ready ?? "ready";
            });
          },
        },
        0.04,
      );

      tl.to(progressWrapRef.current, { opacity: 1, duration: 0.1 }, 0.12)
        .to(
          progressObj,
          {
            value: 100,
            duration: 0.36,
            ease: "power1.inOut",
            onUpdate: () => {
              if (progressLabelRef.current) {
                progressLabelRef.current.textContent = `${Math.round(progressObj.value)}%`;
              }
            },
          },
          0.12,
        )
        .to(
          progressRef.current,
          { scaleX: 1, duration: 0.36, ease: "power1.inOut" },
          0.12,
        );

      tl.to(steps, { opacity: 0.22, duration: 0.12 }, 0.36)
        .to(progressWrapRef.current, { opacity: 0.28, duration: 0.12 }, 0.36)
        .to(brandRef.current, { opacity: 1, y: 0, duration: 0.16 }, 0.38)
        .to(subRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.44)
        .to(stampRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.48);

      // Unlock page mid-sequence so content emerges under dissolve
      tl.add(() => {
        onComplete();
      }, 0.48);

      tl.to(
        panelRef.current,
        { opacity: 0, y: -8, duration: 0.2, ease: "power2.out" },
        0.5,
      ).to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.18,
          ease: "power2.out",
          onComplete: () => {
            document.body.style.overflow = "";
            setDone(true);
          },
        },
        0.54,
      );
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
    // bootKey forces remount via parent key — keep deps stable
  }, [bootKey, onComplete, reduced]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/15 will-change-[opacity]"
      aria-live="polite"
      aria-busy="true"
      role="status"
    >
      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-xl px-6 font-mono will-change-[opacity,transform]"
      >
        <div ref={headerRef} style={{ opacity: 0 }}>
          <p className="text-[10px] uppercase tracking-[0.22em] text-mute">
            prince.release — system boot
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-volt">
            v0.0 · initializing
          </p>
        </div>

        <div className="mt-10 space-y-2">
          {BOOT_STEPS.map((step, i) => (
            <div
              key={step.id}
              ref={(el) => {
                stepsRef.current[i] = el;
              }}
              className="flex items-center justify-between text-xs tracking-wide text-mute"
              style={{ opacity: 0 }}
            >
              <span>
                [{i + 1}/{BOOT_STEPS.length}] {step.label}
              </span>
              <span
                ref={(el) => {
                  statusRefs.current[i] = el;
                }}
                className="text-paper/60"
              >
                waiting
              </span>
            </div>
          ))}
        </div>

        <div ref={progressWrapRef} style={{ opacity: 0 }} className="mt-8">
          <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-mute">
            <span>install progress</span>
            <span ref={progressLabelRef}>0%</span>
          </div>
          <div className="mt-2 h-[2px] w-full overflow-hidden bg-line">
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-volt will-change-transform"
            />
          </div>
        </div>

        <div className="mt-14 border-t border-line/80 pt-10">
          <h1
            ref={brandRef}
            style={{ opacity: 0 }}
            className="font-display text-[clamp(2.75rem,10vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-paper will-change-[opacity,transform]"
          >
            {site.shortName.toUpperCase()}
          </h1>
          <p
            ref={subRef}
            style={{ opacity: 0 }}
            className="mt-3 text-xs uppercase tracking-[0.22em] text-volt"
          >
            Release Notes
          </p>
          <p
            ref={stampRef}
            style={{ opacity: 0 }}
            className="mt-6 text-[10px] uppercase tracking-[0.18em] text-mute"
          >
            <span className="text-volt">v1.0</span>
            <span className="mx-2 text-line">·</span>
            First Commit
            <span className="mx-2 text-line">·</span>
            installed
            <span className="ml-1 text-volt">_</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function BootSequence() {
  const { bootKey } = useReleaseSession();
  const { completeBoot } = useReleaseActions();
  const reduced = useReducedMotion();

  return (
    <BootSequenceRun
      key={bootKey}
      bootKey={bootKey}
      onComplete={completeBoot}
      reduced={reduced}
    />
  );
}
