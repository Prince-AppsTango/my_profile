/**
 * High-frequency chapter progress — outside React.
 * VersionRail reads via subscribe; scroll never setStates every pixel.
 */
let progress = 0;
let activeId = null;
const listeners = new Set();
let raf = 0;
let pending = null;

export function getChapterProgress() {
  return { id: activeId, progress };
}

export function subscribeChapterProgress(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setChapterProgressExternal(versionId, value) {
  const next = Math.max(0, Math.min(1, value));
  pending = { id: versionId, progress: next };
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    if (!pending) return;
    const { id, progress: p } = pending;
    pending = null;
    // Skip tiny noise
    if (id === activeId && Math.abs(p - progress) < 0.015) return;
    activeId = id;
    progress = p;
    listeners.forEach((fn) => fn(activeId, progress));
  });
}

export function resetChapterProgress() {
  activeId = null;
  progress = 0;
  pending = null;
  if (raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  listeners.forEach((fn) => fn(null, 0));
}
