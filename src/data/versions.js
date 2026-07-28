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
    description: "Learning programming, foundations, and early curiosity.",
  },
  {
    id: "v2.0",
    label: "v2.0",
    title: "Mobile Runtime",
    href: "#hero",
    sectionId: "hero",
    scrollable: true,
    description: "First Flutter and React Native apps start shipping.",
  },
  {
    id: "v3.0",
    label: "v3.0",
    title: "Cross-Platform",
    href: "#skills",
    sectionId: "skills",
    scrollable: true,
    description: "Production apps, Firebase, APIs, and architecture come together.",
  },
  {
    id: "v4.0",
    label: "v4.0",
    title: "Systems",
    href: "#projects",
    sectionId: "projects",
    scrollable: true,
    description: "Complex products, scalable systems, and ownership at product level.",
  },
  {
    id: "v5.0",
    label: "v5.0",
    title: "Senior Release",
    href: "#experience",
    sectionId: "experience",
    scrollable: true,
    description: "Leadership, mentoring, and end-to-end product ownership.",
  },
  {
    id: "vNext",
    label: "vNext",
    title: "In Development",
    href: "#vnext",
    sectionId: "vnext",
    scrollable: true,
    description: "AI, Kotlin Multiplatform, and backend systems currently in progress.",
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
