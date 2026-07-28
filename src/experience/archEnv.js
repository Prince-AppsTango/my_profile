/**
 * Mutable architecture environment state.
 * Read by the canvas RAF loop — never triggers React renders.
 */
const state = {
  versionId: "v1.0",
  highlight: null, // cluster id | null
  pointer: { x: -9999, y: -9999, active: false },
  scrollY: 0,
  bootComplete: false,
};

export const archEnv = {
  get() {
    return state;
  },

  setVersion(versionId) {
    if (versionId) state.versionId = versionId;
  },

  setHighlight(clusterId) {
    state.highlight = clusterId || null;
  },

  setPointer(x, y, active = true) {
    state.pointer.x = x;
    state.pointer.y = y;
    state.pointer.active = active;
  },

  clearPointer() {
    state.pointer.active = false;
  },

  setScrollY(y) {
    state.scrollY = y || 0;
  },

  setBootComplete(v) {
    state.bootComplete = Boolean(v);
  },
};
