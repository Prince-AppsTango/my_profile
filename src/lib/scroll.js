/** Shared Lenis handle — navigation must use this, not native scrollIntoView. */
let lenisInstance = null;

export function setLenisInstance(instance) {
  lenisInstance = instance;
}

export function getLenisInstance() {
  return lenisInstance;
}

/**
 * Scroll to an element or absolute Y. Always works — Lenis or native fallback.
 */
export function scrollToElement(el, { offset = -80, duration = 0.95 } = {}) {
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, {
      offset,
      duration,
      immediate: false,
      force: true,
      lock: false,
    });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export function scrollToY(y, { duration = 0.95 } = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { duration, force: true });
    return;
  }
  window.scrollTo({ top: y, behavior: "smooth" });
}
