import { projects } from "./projects";

export const skillGroups = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Dart", "Kotlin"],
  },
  {
    category: "Mobile Dev",
    items: ["React Native", "Flutter", "Android (Kotlin)"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Redux", "Redux-Saga", "Tailwind CSS"],
  },
  {
    category: "Backend & tools",
    items: ["Node.js", "Firebase", "Socket.io", "Git"],
  },
];

/** Canonical tech nodes for the interactive ecosystem (Phase 2). */
export const technologyNodes = [
  { id: "javascript", label: "JavaScript", aliases: ["JavaScript"] },
  { id: "typescript", label: "TypeScript", aliases: ["TypeScript"] },
  { id: "dart", label: "Dart", aliases: ["Dart"] },
  { id: "kotlin", label: "Kotlin", aliases: ["Kotlin", "Android (Kotlin)"] },
  { id: "react-native", label: "React Native", aliases: ["React Native"] },
  { id: "flutter", label: "Flutter", aliases: ["Flutter"] },
  { id: "react", label: "React.js", aliases: ["React.js", "React"] },
  { id: "nextjs", label: "Next.js", aliases: ["Next.js"] },
  { id: "redux", label: "Redux", aliases: ["Redux", "Redux Toolkit"] },
  { id: "redux-saga", label: "Redux-Saga", aliases: ["Redux-Saga"] },
  { id: "tailwind", label: "Tailwind CSS", aliases: ["Tailwind CSS"] },
  { id: "nodejs", label: "Node.js", aliases: ["Node.js"] },
  { id: "firebase", label: "Firebase", aliases: ["Firebase"] },
  { id: "socketio", label: "Socket.io", aliases: ["Socket.io"] },
  { id: "agora", label: "Agora", aliases: ["Agora"] },
  { id: "bloc", label: "BLoC", aliases: ["BLoC"] },
  { id: "revenuecat", label: "RevenueCat", aliases: ["RevenueCat"] },
  { id: "compose", label: "Jetpack Compose", aliases: ["Jetpack Compose"] },
  { id: "cognito", label: "Amplify Cognito", aliases: ["Amplify Cognito"] },
  { id: "git", label: "Git", aliases: ["Git"] },
];

export function projectsForTechnology(nodeId) {
  const node = technologyNodes.find((n) => n.id === nodeId);
  if (!node) return [];
  return projects.filter((project) =>
    project.tags.some((tag) => node.aliases.includes(tag)),
  );
}
