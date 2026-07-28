import { useEffect, useRef, memo } from "react";
import {
  setupReleaseExperience,
  showAllExperienceContent,
} from "./setupReleaseExperience";
import {
  useReleaseActions,
  useReleaseSession,
} from "../hooks/useRelease";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Post-boot continuity: reveal homepage content, register navigation API.
 * Subscribes only to session + actions — never re-renders on chapter progress.
 */
export const ReleaseExperience = memo(function ReleaseExperience() {
  const { bootComplete } = useReleaseSession();
  const {
    enterChapter,
    activateRail,
    registerExperienceApi,
  } = useReleaseActions();
  const reduced = useReducedMotion();
  const apiRef = useRef(null);

  useEffect(() => {
    if (!bootComplete) return undefined;

    if (reduced) {
      showAllExperienceContent();
      enterChapter("v1.0");
      activateRail();
      return undefined;
    }

    let cancelled = false;

    const frame = requestAnimationFrame(async () => {
      const api = setupReleaseExperience({
        onChapterEnter: (versionId) => enterChapter(versionId),
      });
      apiRef.current = api;
      registerExperienceApi(api);

      if (cancelled) return;

      await api.startFirstRelease(
        (versionId) => enterChapter(versionId),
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
    registerExperienceApi,
  ]);

  return null;
});
