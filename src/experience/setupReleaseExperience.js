import { gsap } from "gsap";
import { pace } from "./pace";
import { scrollableVersions } from "../data/versions";
import { scrollToElement } from "../lib/scroll";
import { setChapterProgressExternal } from "./chapterProgressStore";

function collectInstallNodes(chapter) {
  const nodes = [];
  chapter
    .querySelectorAll("[data-reveal-line], [data-reveal], [data-changelog-item]")
    .forEach((el) => {
      nodes.push(el);
    });
  return nodes;
}

function hideInstallNodes(nodes) {
  gsap.set(nodes, { autoAlpha: 0, y: 10, force3D: true });
}

function revealChapterInstant(chapter) {
  if (!chapter) return;
  const nodes = collectInstallNodes(chapter);
  gsap.killTweensOf(nodes);
  gsap.set(nodes, { autoAlpha: 1, y: 0, clearProps: "transform" });
}

/** Fast staggered reveal — timeline created once per chapter first visit. */
export function playChapterInstall(chapter) {
  return new Promise((resolve) => {
    const nodes = collectInstallNodes(chapter);
    if (!nodes.length) {
      resolve();
      return;
    }

    hideInstallNodes(nodes);

    const tl = gsap.timeline({
      defaults: { ease: pace.easeOut, force3D: true },
      onComplete: resolve,
    });

    tl.to(nodes, {
      autoAlpha: 1,
      y: 0,
      duration: pace.reveal,
      stagger: 0.05,
    });
  });
}

/**
 * Active chapter via IntersectionObserver (boundary only).
 * Progress via rAF — never React setState per pixel.
 * Install GSAP timelines created once per chapter.
 */
export function setupReleaseExperience({ onChapterEnter }) {
  const seenChapters = new Set();
  const installedContent = new Set();
  /** versionId → timeline (created once) */
  const installTimelines = new Map();
  let busy = false;
  let cancelled = false;
  const queue = [];
  let activeTimeline = null;
  let activeVersionId = null;
  let rafScroll = 0;
  let observer = null;
  let chapters = [];

  const runQueue = async () => {
    if (busy) return;
    busy = true;
    while (queue.length && !cancelled) {
      const job = queue.shift();
      try {
        await job();
      } catch {
        /* ignore */
      }
    }
    busy = false;
  };

  const enqueue = (job) => {
    if (cancelled) return;
    queue.push(job);
    runQueue();
  };

  const chapterEl = (versionId) =>
    document.querySelector(`[data-release-chapter="${versionId}"]`);

  const installChapter = (versionId, chapter) => {
    enqueue(async () => {
      if (cancelled) return;
      if (activeVersionId !== versionId) {
        activeVersionId = versionId;
        onChapterEnter?.(versionId, {
          firstVisit: !seenChapters.has(versionId),
          silent: true,
        });
      }
      seenChapters.add(versionId);

      if (!installedContent.has(versionId)) {
        installedContent.add(versionId);
        const nodes = collectInstallNodes(chapter);
        hideInstallNodes(nodes);

        let tl = installTimelines.get(versionId);
        if (!tl) {
          tl = gsap.timeline({
            paused: true,
            defaults: { ease: pace.easeOut, force3D: true },
          });
          tl.to(nodes, {
            autoAlpha: 1,
            y: 0,
            duration: pace.reveal,
            stagger: 0.045,
          });
          installTimelines.set(versionId, tl);
        }

        await new Promise((resolve) => {
          activeTimeline = tl;
          tl.eventCallback("onComplete", resolve);
          tl.restart();
        });
        activeTimeline = null;
      }
    });
  };

  /** Unlock content for rail jumps — one enterChapter at navigateTo */
  const prepareNavigation = (versionId) => {
    const order = scrollableVersions.map((v) => v.id);
    const targetIdx = order.indexOf(versionId);
    if (targetIdx < 0) return;

    if (activeTimeline) {
      activeTimeline.pause();
      activeTimeline = null;
    }
    queue.length = 0;

    for (let i = 0; i <= targetIdx; i += 1) {
      const id = order[i];
      const chapter = chapterEl(id);
      seenChapters.add(id);
      installedContent.add(id);
      if (chapter) revealChapterInstant(chapter);
    }
  };

  const updateActiveProgress = () => {
    rafScroll = 0;
    if (!activeVersionId) return;
    const el = chapterEl(activeVersionId);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const view = window.innerHeight || 1;
    const raw = (view * 0.45 - rect.top) / (rect.height + view * 0.2);
    setChapterProgressExternal(activeVersionId, raw);
  };

  const onScroll = () => {
    if (rafScroll) return;
    rafScroll = requestAnimationFrame(updateActiveProgress);
  };

  const pickActiveFromVisibility = () => {
    const viewH = window.innerHeight || 1;
    const focusY = viewH * 0.38;
    let best = null;
    let bestDist = Infinity;

    chapters.forEach((chapter) => {
      const rect = chapter.getBoundingClientRect();
      if (rect.bottom < viewH * 0.12 || rect.top > viewH * 0.92) return;
      const mid = (rect.top + rect.bottom) * 0.5;
      const dist = Math.abs(mid - focusY);
      if (dist < bestDist) {
        bestDist = dist;
        best = chapter;
      }
    });

    if (!best) return;
    const versionId = best.dataset.releaseChapter;
    if (!versionId || versionId === activeVersionId) {
      requestAnimationFrame(updateActiveProgress);
      return;
    }
    installChapter(versionId, best);
    requestAnimationFrame(updateActiveProgress);
  };

  chapters = Array.from(document.querySelectorAll("[data-release-chapter]"));

  chapters.forEach((chapter) => {
    const nodes = collectInstallNodes(chapter);
    hideInstallNodes(nodes);
  });

  observer = new IntersectionObserver(
    () => {
      // Only re-evaluate on intersection changes — not every pixel
      requestAnimationFrame(pickActiveFromVisibility);
    },
    {
      root: null,
      rootMargin: "-20% 0px -35% 0px",
      threshold: [0, 0.25, 0.5, 0.75],
    },
  );

  chapters.forEach((chapter) => observer.observe(chapter));
  window.addEventListener("scroll", onScroll, { passive: true });

  return {
    destroy: () => {
      cancelled = true;
      queue.length = 0;
      if (activeTimeline) activeTimeline.pause();
      installTimelines.forEach((tl) => tl.kill());
      installTimelines.clear();
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafScroll) cancelAnimationFrame(rafScroll);
    },

    prepareNavigation,

    async startFirstRelease(onEnter, onReady) {
      const first = chapterEl("v1.0");
      if (!first) {
        onReady?.();
        return;
      }

      onReady?.();
      activeVersionId = "v1.0";
      seenChapters.add("v1.0");
      onEnter?.("v1.0", { firstVisit: false, silent: true });

      if (!installedContent.has("v1.0")) {
        installedContent.add("v1.0");
        await playChapterInstall(first);
      } else {
        revealChapterInstant(first);
      }
      requestAnimationFrame(updateActiveProgress);
    },

    navigateTo(versionId) {
      const version = scrollableVersions.find((v) => v.id === versionId);
      if (!version?.sectionId) return false;

      prepareNavigation(versionId);
      activeVersionId = versionId;

      const el = document.getElementById(version.sectionId);
      if (!el) return false;

      scrollToElement(el, { offset: -80, duration: 0.85 });
      // Single chapter enter — ReleaseProvider already set active
      requestAnimationFrame(updateActiveProgress);
      return true;
    },
  };
}

export function showAllExperienceContent() {
  gsap.set("[data-reveal], [data-reveal-line], [data-changelog-item]", {
    autoAlpha: 1,
    y: 0,
    x: 0,
  });
}
