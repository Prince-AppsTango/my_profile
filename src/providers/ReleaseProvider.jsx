import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import { scrollableVersions, versions } from "../data/versions";
import { scrollToElement } from "../lib/scroll";
import {
  ReleaseActionsContext,
  ReleaseSessionContext,
  ReleaseChapterContext,
  ReleaseContext,
} from "./releaseContext";
import { resetChapterProgress } from "../experience/chapterProgressStore";

function unlockThroughId(versionId, prev) {
  const order = scrollableVersions.map((v) => v.id);
  const idx = order.indexOf(versionId);
  if (idx < 0) {
    if (prev.has(versionId)) return prev;
    const next = new Set(prev);
    next.add(versionId);
    return next;
  }
  for (let i = 0; i <= idx; i += 1) {
    if (!prev.has(order[i])) {
      const next = new Set(prev);
      for (let j = 0; j <= idx; j += 1) next.add(order[j]);
      return next;
    }
  }
  return prev;
}

export function ReleaseProvider({ children }) {
  const [activeVersionId, setActiveVersionId] = useState(null);
  const [unlockedVersions, setUnlockedVersions] = useState(() => new Set());
  const [railActive, setRailActive] = useState(false);
  const [bootComplete, setBootComplete] = useState(false);
  const [bootKey, setBootKey] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const experienceApiRef = useRef(null);
  const activeRef = useRef(null);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const togglePalette = useCallback(() => setPaletteOpen((v) => !v), []);

  const registerExperienceApi = useCallback((api) => {
    experienceApiRef.current = api;
  }, []);

  const activateRail = useCallback(() => {
    setRailActive(true);
  }, []);

  const updateChapterProgress = useCallback(() => {}, []);

  const enterChapter = useCallback((versionId) => {
    const version = versions.find((v) => v.id === versionId);
    if (!version) return { installed: false };

    if (activeRef.current !== versionId) {
      activeRef.current = versionId;
      setActiveVersionId(versionId);
    }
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
    activeRef.current = null;
    setActiveVersionId(null);
    setUnlockedVersions(new Set());
    resetChapterProgress();
    experienceApiRef.current?.destroy?.();
    experienceApiRef.current = null;
    setBootKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const navigateToVersion = useCallback((versionId) => {
    const version = versions.find((v) => v.id === versionId);
    if (!version?.sectionId) return;

    setPaletteOpen(false);

    if (activeRef.current !== versionId) {
      activeRef.current = versionId;
      setActiveVersionId(versionId);
    }
    setUnlockedVersions((prev) => unlockThroughId(versionId, prev));

    const api = experienceApiRef.current;
    if (api?.navigateTo) {
      api.navigateTo(versionId);
      return;
    }

    const el = document.getElementById(version.sectionId);
    if (el) scrollToElement(el, { offset: -80, duration: 0.85 });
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

  const actions = useMemo(
    () => ({
      activateRail,
      updateChapterProgress,
      enterChapter,
      registerExperienceApi,
      navigateToVersion,
      completeBoot,
      replayBoot,
      openPalette,
      closePalette,
      togglePalette,
      scrollToHref,
      completeInstall: () => {},
    }),
    [
      activateRail,
      updateChapterProgress,
      enterChapter,
      registerExperienceApi,
      navigateToVersion,
      completeBoot,
      replayBoot,
      openPalette,
      closePalette,
      togglePalette,
      scrollToHref,
    ],
  );

  const session = useMemo(
    () => ({
      railActive,
      bootComplete,
      bootKey,
      paletteOpen,
      installing: false,
      installFlash: null,
      installGeneration: 0,
    }),
    [railActive, bootComplete, bootKey, paletteOpen],
  );

  const chapter = useMemo(
    () => ({
      activeVersionId,
      unlockedVersions,
      chapterProgress: 0,
      scrollableVersions,
    }),
    [activeVersionId, unlockedVersions],
  );

  // Legacy combined value for callers still using useRelease()
  const legacy = useMemo(
    () => ({
      ...actions,
      ...session,
      ...chapter,
    }),
    [actions, session, chapter],
  );

  return (
    <ReleaseActionsContext.Provider value={actions}>
      <ReleaseSessionContext.Provider value={session}>
        <ReleaseChapterContext.Provider value={chapter}>
          <ReleaseContext.Provider value={legacy}>
            {children}
          </ReleaseContext.Provider>
        </ReleaseChapterContext.Provider>
      </ReleaseSessionContext.Provider>
    </ReleaseActionsContext.Provider>
  );
}
