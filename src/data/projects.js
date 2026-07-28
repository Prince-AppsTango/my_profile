/**
 * Single source of truth for project content.
 * featured: immersive storytelling chapters (Phase 2)
 * archive: compact rail — all remaining content preserved
 */
export const projects = [
  {
    id: "credit-genius",
    title: "Credit Genius",
    description:
      "Cross-platform financial credit management app built with Flutter. Features Speech-to-text, deep linking, local data persistence (Hive), and comprehensive Firebase integration.",
    tags: ["Flutter", "BLoC", "Firebase", "RevenueCat", "Sentry", "Dart", "Hive"],
    link: null,
    github: null,
    featured: true,
    thesis: "Fintech depth on Flutter — speech, deep links, and resilient local state.",
  },
  {
    id: "sanjeevani",
    title: "Sanjeevani",
    description:
      "Specialized Android application for hospital operations. Features appointment scheduling, multichannel consultations (chat/video), and live sessions with doctors.",
    tags: ["React Native", "Redux", "Agora", "Socket.io", "Firebase"],
    link: null,
    github: null,
    featured: true,
    thesis: "Realtime hospital operations — chat, video, and live clinical sessions.",
  },
  {
    id: "botrich-app",
    title: "Botrich App",
    description:
      "Social platform for professionals. Features feeds, events, and real-time chat with multilingual support (English/Chinese).",
    tags: ["React Native", "Socket.io", "Redux-Saga", "Multilingual"],
    link: null,
    github: null,
    featured: true,
    group: "botrich",
    thesis: "Professional social graph with realtime chat across languages.",
  },
  {
    id: "botrich-web",
    title: "Botrich Web",
    description:
      "A comprehensive web version of the Botrich social platform. built with Next.js for SSR, ensuring seamless synchronization with the mobile app via Socket.io.",
    tags: ["Next.js", "Socket.io", "Redux-Saga", "Tailwind CSS", "React.js"],
    link: null,
    github: null,
    featured: true,
    group: "botrich",
    thesis: "SSR web twin kept in sync with the mobile platform over sockets.",
  },
  {
    id: "upadr",
    title: "Upadr",
    description:
      "User-centric medical procedure management app. Features secure auth (Cognito), step-by-step guides, and accessibility options.",
    tags: ["React Native", "Amplify Cognito", "Redux-Saga"],
    link: null,
    github: null,
    featured: true,
    group: "upadr",
    thesis: "Secure procedure journeys with Cognito and accessibility-first guides.",
  },
  {
    id: "upadr-admin",
    title: "Upadr Admin",
    description:
      "Powerful web admin panel for Upadr. Manage users, procedures, FAQs, and surveys with infinite scroll and robust state management.",
    tags: ["React", "React.js", "Redux Toolkit", "Axios"],
    link: null,
    github: null,
    featured: true,
    group: "upadr",
    thesis: "Operations console for procedures, FAQs, and surveys at scale.",
  },
  {
    id: "observate",
    title: "Observate",
    description:
      "Innovative iOS app for menstrual cycle tracking with social login. Generates Google Calendar events and provides mood insights.",
    tags: ["React Native", "Redux", "Firebase", "Calendar API"],
    link: null,
    github: null,
    featured: true,
    thesis: "Personal health rhythms with calendar intelligence and mood insight.",
  },
  {
    id: "event-management",
    title: "Event Management",
    description:
      "Comprehensive Android app for event planning and staff management. Manage weddings/parties, assign tasks, and handle salary disbursements.",
    tags: ["React Native", "Redux", "Redux-Saga"],
    link: null,
    github: null,
    featured: false,
  },
  {
    id: "simplify-you",
    title: "Simplify You",
    description:
      "Livestream platform for beauty parlours. Admins create courses/streams with monetization options and Apple Pay integration.",
    tags: ["React Native", "Agora", "In-App Purchase", "Redux Toolkit"],
    link: null,
    github: null,
    featured: false,
  },
  {
    id: "upadr-clone",
    title: "Upadr-Clone",
    description:
      "Native Android app using Kotlin and Jetpack Compose. Implements MVVM architecture, Retrofit for APIs, and Hilt for dependency injection.",
    tags: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Retrofit"],
    link: null,
    github: null,
    featured: false,
  },
  {
    id: "iconcal",
    title: "IconCal",
    description:
      "Cross-platform calendar app with icon-based event creation. Syncs with Google/iOS Calendar and offers premium subscriptions.",
    tags: ["Flutter", "Dart", "SQLite", "RevenueCat"],
    link: null,
    github: null,
    featured: false,
  },
  {
    id: "oneword",
    title: "OneWord",
    description:
      "Android notification management app. Captures notifications, offers background sync, and includes user authentication with OTP.",
    tags: ["Kotlin", "Jetpack Compose", "Room DB", "WorkManager"],
    link: null,
    github: null,
    featured: false,
  },
  {
    id: "snappi",
    title: "Snappi",
    description:
      "Uber-like taxi booking app for Android & iOS. Features real-time tracking, diverse vehicle options, and seamless payments.",
    tags: ["React Native", "Socket.io", "Redux Toolkit", "Firebase"],
    link: null,
    github: null,
    featured: false,
    archived: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);

export function getProjectsByTag(tag) {
  return projects.filter((p) => p.tags.includes(tag));
}
