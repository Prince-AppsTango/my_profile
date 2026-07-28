/**
 * Locked release chapter map — Design Bible §20.
 * Rich metadata powers the Version Rail storytelling.
 */
export const versions = [
  {
    id: "v0.0",
    label: "v0.0",
    title: "Boot Sequence",
    href: null,
    scrollable: false,
    description: "System initialization.",
  },
  {
    id: "v1.0",
    label: "v1.0",
    title: "First Commit",
    href: "#about",
    sectionId: "about",
    scrollable: true,
    description: "Origin release — who ships, and why.",
  },
  {
    id: "v2.0",
    label: "v2.0",
    title: "Mobile Runtime",
    href: "#hero",
    sectionId: "hero",
    scrollable: true,
    description: "Cross-device runtime comes online.",
  },
  {
    id: "v3.0",
    label: "v3.0",
    title: "Cross-Platform",
    href: "#skills",
    sectionId: "skills",
    scrollable: true,
    description: "Dependencies unlock across the stack.",
  },
  {
    id: "v4.0",
    label: "v4.0",
    title: "Systems",
    href: "#projects",
    sectionId: "projects",
    scrollable: true,
    description: "Shipped products enter the changelog.",
  },
  {
    id: "v5.0",
    label: "v5.0",
    title: "Senior Release",
    href: "#experience",
    sectionId: "experience",
    scrollable: true,
    description: "Ownership, mentorship, architecture.",
  },
  {
    id: "vNext",
    label: "vNext",
    title: "Shipping",
    href: "#vnext",
    sectionId: "vnext",
    scrollable: true,
    description: "Unreleased — currently building.",
  },
  {
    id: "connect",
    label: "Connect",
    title: "Patch Notes → You",
    href: "#contact",
    sectionId: "contact",
    scrollable: true,
    description: "Open a channel. Let's ship together.",
  },
];

export const scrollableVersions = versions.filter((v) => v.scrollable);

export function getVersionBySectionId(sectionId) {
  return versions.find((v) => v.sectionId === sectionId) ?? null;
}
