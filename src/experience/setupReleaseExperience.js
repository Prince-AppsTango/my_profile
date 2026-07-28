import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pace } from "./pace";
import { scrollableVersions } from "../data/versions";
import { scrollToElement } from "../lib/scroll";

gsap.registerPlugin(ScrollTrigger);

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

/** Fast staggered reveal — one timeline, opacity + translateY only. */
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

    // Single stagger pass — no idle gaps between each item
    tl.to(nodes, {
      autoAlpha: 1,
      y: 0,
      duration: pace.reveal,
      stagger: 0.05,
    });
  });
}

/**
 * One continuous release experience.
 * Rail navigation never waits on cinematic reveals.
 */
export function setupReleaseExperience({ onChapterEnter, onChapterProgress }) {
  const seenChapters = new Set();
  const installedContent = new Set();
  let busy = false;
  let cancelled = false;
  const queue = [];
  let activeTimeline = null;

  const runQueue = async () => {
    if (busy) return;
    busy = true;
    while (queue.length && !cancelled) {
      const job = queue.shift();
      try {
        await job();
      } catch {
        /* ignore aborted installs */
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

  /** Instant unlock — never queued, never waits. */
  const prepareNavigation = (versionId) => {
    const order = scrollableVersions.map((v) => v.id);
    const targetIdx = order.indexOf(versionId);
    if (targetIdx < 0) return;

    // Stop cinematic installs so rail clicks always feel instant
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }
    queue.length = 0;

    for (let i = 0; i <= targetIdx; i += 1) {
      const id = order[i];
      const chapter = chapterEl(id);
      seenChapters.add(id);
      installedContent.add(id);
      if (chapter) revealChapterInstant(chapter);
      onChapterEnter?.(id, { firstVisit: false, silent: true });
    }
  };

  const ctx = gsap.context(() => {
    const chapters = gsap.utils.toArray("[data-release-chapter]");

    chapters.forEach((chapter) => {
      const versionId = chapter.dataset.releaseChapter;
      if (!versionId) return;

      const nodes = collectInstallNodes(chapter);
      hideInstallNodes(nodes);

      ScrollTrigger.create({
        trigger: chapter,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          onChapterProgress?.(versionId, self.progress);
        },
      });

      ScrollTrigger.create({
        trigger: chapter,
        start: "top 55%",
        onEnter: () => {
          enqueue(async () => {
            if (cancelled) return;
            onChapterEnter?.(versionId, {
              firstVisit: !seenChapters.has(versionId),
              silent: true,
            });
            seenChapters.add(versionId);

            if (!installedContent.has(versionId)) {
              installedContent.add(versionId);
              const nodesInner = collectInstallNodes(chapter);
              hideInstallNodes(nodesInner);
              await new Promise((resolve) => {
                const tl = gsap.timeline({
                  defaults: { ease: pace.easeOut, force3D: true },
                  onComplete: resolve,
                });
                activeTimeline = tl;
                tl.to(nodesInner, {
                  autoAlpha: 1,
                  y: 0,
                  duration: pace.reveal,
                  stagger: 0.045,
                });
              });
              activeTimeline = null;
            } else {
              revealChapterInstant(chapter);
            }
          });
        },
        onEnterBack: () => {
          onChapterEnter?.(versionId, { firstVisit: false, silent: true });
          if (installedContent.has(versionId)) {
            revealChapterInstant(chapter);
          }
        },
      });
    });

    ScrollTrigger.refresh(true);
  });

  return {
    destroy: () => {
      cancelled = true;
      queue.length = 0;
      if (activeTimeline) activeTimeline.kill();
      ctx.revert();
    },

    prepareNavigation,

    async startFirstRelease(onEnter, onReady) {
      const first = chapterEl("v1.0");
      if (!first) {
        onReady?.();
        return;
      }

      onReady?.();

      await new Promise((resolve) => {
        enqueue(async () => {
          if (cancelled) {
            resolve();
            return;
          }
          seenChapters.add("v1.0");
          onEnter?.("v1.0", { firstVisit: false, silent: true });

          if (!installedContent.has("v1.0")) {
            installedContent.add("v1.0");
            await playChapterInstall(first);
          } else {
            revealChapterInstant(first);
          }
          resolve();
        });
      });
    },

    /**
     * Rail / palette jump — scroll happens immediately.
     * Content unlock is synchronous; never blocked by install queue.
     */
    navigateTo(versionId) {
      const version = scrollableVersions.find((v) => v.id === versionId);
      if (!version?.sectionId) return false;

      prepareNavigation(versionId);

      const el = document.getElementById(version.sectionId);
      if (!el) return false;

      // Scroll first frame after unlock so layout heights are correct
      scrollToElement(el, { offset: -80, duration: 0.9 });
      onChapterEnter?.(versionId, { firstVisit: false, silent: true });

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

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
