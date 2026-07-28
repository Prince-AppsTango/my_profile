/**
 * Keyboard shortcuts for Release Palette (Phase 1 scaffold).
 * Commands that jump versions; empty actions reserved for later phases.
 */
export const shortcuts = [
  {
    id: "palette",
    label: "Open release index",
    keys: ["Meta+K", "Control+K"],
    group: "System",
  },
  {
    id: "boot",
    label: "Replay boot sequence",
    keys: ["Shift+B"],
    group: "System",
    action: "replay-boot",
  },
  {
    id: "v1.0",
    label: "v1.0 — First Commit",
    keys: [],
    group: "Versions",
    href: "#about",
  },
  {
    id: "v2.0",
    label: "v2.0 — Mobile Runtime",
    keys: [],
    group: "Versions",
    href: "#hero",
  },
  {
    id: "v3.0",
    label: "v3.0 — Cross-Platform",
    keys: [],
    group: "Versions",
    href: "#skills",
  },
  {
    id: "v4.0",
    label: "v4.0 — Systems",
    keys: [],
    group: "Versions",
    href: "#projects",
  },
  {
    id: "v5.0",
    label: "v5.0 — Senior Release",
    keys: [],
    group: "Versions",
    href: "#experience",
  },
  {
    id: "vNext",
    label: "vNext — In Development",
    keys: [],
    group: "Versions",
    href: "#vnext",
  },
  {
    id: "connect",
    label: "Connect",
    keys: [],
    group: "Versions",
    href: "#contact",
  },
];
