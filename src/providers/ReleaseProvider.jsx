import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { scrollableVersions, versions } from "../data/versions";
import { scrollToElement } from "../lib/scroll";
import { ReleaseContext } from "./releaseContext";

function unlockThroughId(versionId, prev) {
  const next = new Set(prev);
  const order = scrollableVersions.map((v) => v.id);
  const idx = order.indexOf(versionId);
  if (idx < 0) {
    next.add(versionId);
    return next;
  }
  for (let i = 0; i <= idx; i += 1) next.add(order[i]);
  return next;
}

export function ReleaseProvider({ children }) {
  const [activeVersionId, setActiveVersionId] = useState(null);
  const [unlockedVersions, setUnlockedVersions] = useState(() => new Set());
  const [railActive, setRailActive] = useState(false);
  const [bootComplete, setBootComplete] = useState(false);
  const [bootKey, setBootKey] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [chapterProgress, setChapterProgress] = useState(0);
  const experienceApiRef = useRef(null);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const togglePalette = useCallback(() => setPaletteOpen((v) => !v), []);

  const registerExperienceApi = useCallback((api) => {
    experienceApiRef.current = api;
  }, []);

  const activateRail = useCallback(() => {
    setRailActive(true);
  }, []);

  const updateChapterProgress = useCallback((progress) => {
    setChapterProgress(Math.max(0, Math.min(1, progress)));
  }, []);

  const enterChapter = useCallback(async (versionId) => {
    const version = versions.find((v) => v.id === versionId);
    if (!version) return { installed: false };

    setActiveVersionId(versionId);
    setUnlockedVersions((prev) => unlockThroughId(versionId, prev));
    return { installed: false };
  }, []);

  const completeBoot = useCallback(() => {
    setBootComplete(true);
  }, []);

  const replayBoot = useCallback(() => {
    setPaletteOpen(false);
    setRailActive(false);
    setBootComplete(false);
    setActiveVersionId(null);
    setUnlockedVersions(new Set());
    setChapterProgress(0);
    experienceApiRef.current?.destroy?.();
    experienceApiRef.current = null;
    setBootKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  /**
   * Always navigates — never a dead click.
   * 1) Update rail state immediately
   * 2) Unlock + reveal via experience API (or DOM fallback)
   * 3) Scroll with Lenis immediately
   */
  const navigateToVersion = useCallback((versionId) => {
    const version = versions.find((v) => v.id === versionId);
    if (!version?.sectionId) return;

    setPaletteOpen(false);
    setActiveVersionId(versionId);
    setUnlockedVersions((prev) => unlockThroughId(versionId, prev));

    const api = experienceApiRef.current;
    if (api?.navigateTo) {
      api.navigateTo(versionId);
      return;
    }

    // Fallback if experience layer not ready yet
    const el = document.getElementById(version.sectionId);
    if (el) scrollToElement(el, { offset: -80, duration: 0.9 });
  }, []);

  const scrollToHref = useCallback(
    (href) => {
      if (!href) return;
      const id = href.replace("#", "");
      const version =
        versions.find((v) => v.sectionId === id) ||
        versions.find((v) => v.href === href);

      if (version?.id) {
        navigateToVersion(version.id);
        return;
      }

      setPaletteOpen(false);
      const el = document.getElementById(id);
      if (el) scrollToElement(el, { offset: -80 });
    },
    [navigateToVersion],
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      const isMod = e.metaKey || e.ctrlKey;
      if (isMod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        togglePalette();
        return;
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
      }
      if (
        e.shiftKey &&
        e.key.toLowerCase() === "b" &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        const tag = e.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        replayBoot();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [togglePalette, replayBoot]);

  useEffect(() => {
    if (bootComplete) {
      document.body.dataset.releaseReady = "true";
    } else {
      delete document.body.dataset.releaseReady;
    }
  }, [bootComplete]);

  useEffect(() => {
    if (activeVersionId) {
      document.body.dataset.activeVersion = activeVersionId;
    } else {
      delete document.body.dataset.activeVersion;
    }
  }, [activeVersionId]);

  useEffect(() => {
    delete document.body.dataset.installing;
  }, []);

  const value = useMemo(
    () => ({
      activeVersionId,
      unlockedVersions,
      installFlash: null,
      installing: false,
      railActive,
      installGeneration: 0,
      chapterProgress,
      completeInstall: () => {},
      activateRail,
      updateChapterProgress,
      enterChapter,
      registerExperienceApi,
      navigateToVersion,
      bootComplete,
      bootKey,
      completeBoot,
      replayBoot,
      paletteOpen,
      openPalette,
      closePalette,
      togglePalette,
      scrollToHref,
      scrollableVersions,
    }),
    [
      activeVersionId,
      unlockedVersions,
      railActive,
      chapterProgress,
      activateRail,
      updateChapterProgress,
      enterChapter,
      registerExperienceApi,
      navigateToVersion,
      bootComplete,
      bootKey,
      completeBoot,
      replayBoot,
      paletteOpen,
      openPalette,
      closePalette,
      togglePalette,
      scrollToHref,
    ],
  );

  return (
    <ReleaseContext.Provider value={value}>{children}</ReleaseContext.Provider>
  );
}
