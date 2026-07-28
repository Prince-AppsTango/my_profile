import { useEffect, useRef } from "react";
import {
  setupReleaseExperience,
  showAllExperienceContent,
} from "./setupReleaseExperience";
import { useRelease } from "../hooks/useRelease";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Post-boot continuity: reveal homepage content, register navigation API.
 * No second loader — boot already stamped v1.0 installed.
 */
export function ReleaseExperience() {
  const {
    bootComplete,
    enterChapter,
    activateRail,
    updateChapterProgress,
    registerExperienceApi,
    activeVersionId,
  } = useRelease();
  const reduced = useReducedMotion();
  const apiRef = useRef(null);
  const activeRef = useRef(activeVersionId);

  useEffect(() => {
    activeRef.current = activeVersionId;
  }, [activeVersionId]);

  useEffect(() => {
    if (!bootComplete) return undefined;

    if (reduced) {
      showAllExperienceContent();
      enterChapter("v1.0", { silent: true });
      activateRail();
      return undefined;
    }

    let cancelled = false;

    const frame = requestAnimationFrame(async () => {
      const api = setupReleaseExperience({
        onChapterEnter: (versionId, opts) => enterChapter(versionId, opts),
        onChapterProgress: (versionId, progress) => {
          if (versionId === activeRef.current) {
            updateChapterProgress(progress);
          }
        },
      });
      apiRef.current = api;
      registerExperienceApi(api);

      // Boot overlay is dissolving (~0.3s) — start reveal immediately
      if (cancelled) return;

      await api.startFirstRelease(
        (versionId, opts) => enterChapter(versionId, opts),
        () => {
          if (!cancelled) activateRail();
        },
      );
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      apiRef.current?.destroy();
      apiRef.current = null;
      registerExperienceApi(null);
    };
  }, [
    bootComplete,
    reduced,
    enterChapter,
    activateRail,
    updateChapterProgress,
    registerExperienceApi,
  ]);

  return null;
}
