/**
 * Intentional software architecture — not random links.
 * Topology mirrors real mobile/web engineering systems.
 *
 * Primary spine:
 *            API
 *       ┌────┴────┐
 *     AUTH     PRODUCTS
 *       │         │
 *     REPO      CACHE
 *       │         │
 *    SQLITE   FIREBASE
 *        \     /
 *         SYNC
 */

export const VERSION_ORDER = [
  "v1.0",
  "v2.0",
  "v3.0",
  "v4.0",
  "v5.0",
  "vNext",
  "connect",
];

export function versionRank(id) {
  const i = VERSION_ORDER.indexOf(id);
  return i < 0 ? 0 : i;
}

/** Hand-placed modules (normalized 0–1). Stable architecture trees. */
export const ARCH_NODES = [
  // —— v1.0 · origin spine ——
  { id: "client", label: "CLIENT", cluster: "client", x: 0.28, y: 0.14, since: "v1.0" },
  { id: "api", label: "API", cluster: "api", x: 0.5, y: 0.16, since: "v1.0" },
  { id: "auth", label: "AUTH", cluster: "auth", x: 0.38, y: 0.3, since: "v1.0" },
  { id: "products", label: "PRODUCTS", cluster: "api", x: 0.62, y: 0.3, since: "v1.0" },

  // —— v2.0 · mobile runtime ——
  { id: "flutter", label: "FLUTTER", cluster: "flutter", x: 0.16, y: 0.3, since: "v2.0" },
  { id: "rn", label: "RN", cluster: "mobile", x: 0.16, y: 0.44, since: "v2.0" },
  { id: "sync", label: "SYNC", cluster: "sync", x: 0.5, y: 0.7, since: "v2.0" },

  // —— v3.0 · layered deps ——
  { id: "bloc", label: "BLOC", cluster: "flutter", x: 0.08, y: 0.42, since: "v3.0" },
  { id: "repo", label: "REPO", cluster: "data", x: 0.38, y: 0.44, since: "v3.0" },
  { id: "cache", label: "CACHE", cluster: "data", x: 0.62, y: 0.44, since: "v3.0" },

  // —— v4.0 · distributed ——
  { id: "sqlite", label: "SQLITE", cluster: "flutter", x: 0.38, y: 0.58, since: "v4.0" },
  { id: "firebase", label: "FIREBASE", cluster: "cloud", x: 0.62, y: 0.58, since: "v4.0" },
  { id: "notifications", label: "NOTIFY", cluster: "cloud", x: 0.76, y: 0.46, since: "v4.0" },
  { id: "analytics", label: "ANALYTICS", cluster: "cloud", x: 0.78, y: 0.62, since: "v4.0" },
  { id: "web", label: "WEB", cluster: "web", x: 0.36, y: 0.14, since: "v4.0" },
  { id: "queue", label: "QUEUE", cluster: "sync", x: 0.5, y: 0.56, since: "v4.0" },

  // —— v5.0 · full ecosystem ——
  { id: "icloud", label: "ICLOUD", cluster: "cloud", x: 0.72, y: 0.78, since: "v5.0" },
  { id: "worker", label: "WORKER", cluster: "sync", x: 0.58, y: 0.82, since: "v5.0" },
  { id: "database", label: "DATABASE", cluster: "data", x: 0.4, y: 0.82, since: "v5.0" },

  // —— vNext · unfinished ——
  { id: "draft-a", label: "WIP", cluster: "draft", x: 0.88, y: 0.26, since: "vNext", draft: true },
  { id: "draft-b", label: "WIP", cluster: "draft", x: 0.88, y: 0.52, since: "vNext", draft: true },
  { id: "draft-c", label: "WIP", cluster: "draft", x: 0.1, y: 0.76, since: "vNext", draft: true },
];

/** Architecturally valid dependencies only */
export const ARCH_EDGES = [
  // v1 — API fans to AUTH + PRODUCTS
  { from: "client", to: "api", since: "v1.0", route: "elbow" },
  { from: "api", to: "auth", since: "v1.0", route: "elbow" },
  { from: "api", to: "products", since: "v1.0", route: "elbow" },
  { from: "client", to: "auth", since: "v1.0", route: "line" },

  // v2 — clients talk to API + SYNC
  { from: "flutter", to: "api", since: "v2.0", route: "elbow" },
  { from: "rn", to: "api", since: "v2.0", route: "elbow" },
  { from: "flutter", to: "sync", since: "v2.0", route: "line" },
  { from: "rn", to: "sync", since: "v2.0", route: "line" },
  { from: "api", to: "sync", since: "v2.0", route: "line" },

  // v3 — AUTH→REPO, PRODUCTS→CACHE, BLOC→FLUTTER→REPO
  { from: "auth", to: "repo", since: "v3.0", route: "elbow" },
  { from: "products", to: "cache", since: "v3.0", route: "elbow" },
  { from: "bloc", to: "flutter", since: "v3.0", route: "elbow" },
  { from: "flutter", to: "repo", since: "v3.0", route: "elbow" },
  { from: "repo", to: "cache", since: "v3.0", route: "line" },

  // v4 — persistence + cloud converge on SYNC
  { from: "repo", to: "sqlite", since: "v4.0", route: "elbow" },
  { from: "cache", to: "firebase", since: "v4.0", route: "elbow" },
  { from: "sqlite", to: "sync", since: "v4.0", route: "elbow" },
  { from: "firebase", to: "sync", since: "v4.0", route: "elbow" },
  { from: "firebase", to: "analytics", since: "v4.0", route: "elbow" },
  { from: "firebase", to: "notifications", since: "v4.0", route: "elbow" },
  { from: "flutter", to: "firebase", since: "v4.0", route: "line" },
  { from: "web", to: "api", since: "v4.0", route: "elbow" },
  { from: "web", to: "auth", since: "v4.0", route: "line" },
  { from: "sync", to: "queue", since: "v4.0", route: "elbow" },

  // v5 — ecosystem
  { from: "firebase", to: "icloud", since: "v5.0", route: "elbow" },
  { from: "queue", to: "worker", since: "v5.0", route: "elbow" },
  { from: "sqlite", to: "database", since: "v5.0", route: "elbow" },
  { from: "worker", to: "database", since: "v5.0", route: "line" },
  { from: "icloud", to: "sync", since: "v5.0", route: "line" },

  // vNext
  { from: "draft-a", to: "api", since: "vNext", route: "line", draft: true },
  { from: "draft-b", to: "firebase", since: "vNext", route: "line", draft: true },
  { from: "draft-c", to: "sqlite", since: "vNext", route: "line", draft: true },
];

/** Intentional packet routes — real information flow */
export const FLOW_PATHS = [
  {
    id: "flutter-persist",
    since: "v4.0",
    cluster: "flutter",
    hops: ["flutter", "api", "repo", "sqlite"],
  },
  {
    id: "flutter-analytics",
    since: "v4.0",
    cluster: "flutter",
    hops: ["flutter", "firebase", "analytics"],
  },
  {
    id: "flutter-sync",
    since: "v4.0",
    cluster: "flutter",
    hops: ["flutter", "firebase", "sync"],
  },
  {
    id: "auth-repo",
    since: "v3.0",
    cluster: "auth",
    hops: ["client", "api", "auth", "repo"],
  },
  {
    id: "products-cache",
    since: "v3.0",
    cluster: "api",
    hops: ["api", "products", "cache"],
  },
  {
    id: "rn-api-cache",
    since: "v3.0",
    cluster: "mobile",
    hops: ["rn", "api", "cache"],
  },
  {
    id: "web-auth",
    since: "v4.0",
    cluster: "web",
    hops: ["web", "api", "auth"],
  },
  {
    id: "sync-worker",
    since: "v5.0",
    cluster: "sync",
    hops: ["sync", "queue", "worker", "database"],
  },
  {
    id: "cloud-notify",
    since: "v4.0",
    cluster: "cloud",
    hops: ["api", "firebase", "notifications"],
  },
  {
    id: "v1-login",
    since: "v1.0",
    cluster: "client",
    hops: ["client", "api", "auth"],
  },
  {
    id: "sqlite-sync-firebase",
    since: "v4.0",
    cluster: "flutter",
    hops: ["sqlite", "sync", "firebase"],
  },
];

export const CLUSTER_FOCUS = {
  flutter: ["flutter", "bloc", "repo", "sqlite", "firebase", "sync", "api"],
  mobile: ["rn", "api", "sync", "cache", "firebase", "auth"],
  web: ["web", "api", "auth", "cache", "products"],
  cloud: ["firebase", "analytics", "notifications", "icloud", "sync"],
  native: ["rn", "api", "auth", "sqlite", "database"],
  client: ["client", "api", "auth"],
  api: ["api", "auth", "products", "cache", "repo"],
  auth: ["auth", "api", "client", "repo"],
  data: ["repo", "cache", "sqlite", "database"],
  sync: ["sync", "queue", "worker", "sqlite", "firebase"],
  services: ["api", "auth", "products"],
};

export const PROJECT_CLUSTERS = {
  "credit-genius": "flutter",
  iconcal: "flutter",
  sanjeevani: "mobile",
  "botrich-app": "mobile",
  observate: "mobile",
  "event-management": "mobile",
  "simplify-you": "mobile",
  snappi: "mobile",
  upadr: "mobile",
  "botrich-web": "web",
  "upadr-admin": "web",
  "upadr-clone": "native",
  oneword: "native",
};

export function clusterFromTags(tags = []) {
  const t = tags.map((x) => x.toLowerCase());
  if (t.some((x) => x.includes("flutter") || x.includes("dart") || x.includes("bloc"))) {
    return "flutter";
  }
  if (t.some((x) => x.includes("react native"))) return "mobile";
  if (t.some((x) => x.includes("kotlin") || x.includes("compose"))) return "native";
  if (t.some((x) => x.includes("next") || x === "react" || x.includes("react.js"))) {
    return "web";
  }
  if (t.some((x) => x.includes("firebase"))) return "cloud";
  return "api";
}

export function getProjectCluster(project) {
  if (!project) return null;
  return PROJECT_CLUSTERS[project.id] || clusterFromTags(project.tags) || null;
}

export function focusIdsForCluster(cluster) {
  if (!cluster) return null;
  return new Set(CLUSTER_FOCUS[cluster] || [cluster]);
}

export function nodesForVersion(versionId) {
  const rank = versionRank(versionId);
  return ARCH_NODES.filter((n) => {
    const r = versionRank(n.since);
    if (versionId === "connect") {
      return ["client", "api", "auth", "products"].includes(n.id);
    }
    return r <= rank;
  });
}

export function edgesForVersion(versionId) {
  const visible = new Set(nodesForVersion(versionId).map((n) => n.id));
  const rank = versionRank(versionId);
  return ARCH_EDGES.filter((e) => {
    if (!visible.has(e.from) || !visible.has(e.to)) return false;
    if (versionId === "connect") {
      return (
        ["client", "api", "auth", "products"].includes(e.from) &&
        ["client", "api", "auth", "products"].includes(e.to)
      );
    }
    return versionRank(e.since) <= rank;
  });
}

export function flowsForVersion(versionId) {
  const visible = new Set(nodesForVersion(versionId).map((n) => n.id));
  const rank = versionRank(versionId);
  return FLOW_PATHS.filter((flow) => {
    if (versionRank(flow.since) > rank) return false;
    return flow.hops.every((id) => visible.has(id));
  });
}

export const blueprintProfiles = {
  "v1.0": { density: 0.35, layers: 3, crossLinks: 0.15, dash: false, label: "commit-graph" },
  "v2.0": { density: 0.45, layers: 4, crossLinks: 0.25, dash: false, label: "runtime-graph" },
  "v3.0": { density: 0.55, layers: 4, crossLinks: 0.45, dash: false, label: "dependency-graph" },
  "v4.0": { density: 0.65, layers: 5, crossLinks: 0.55, dash: false, label: "system-map" },
  "v5.0": { density: 0.7, layers: 5, crossLinks: 0.4, dash: false, label: "architecture" },
  vNext: { density: 0.4, layers: 4, crossLinks: 0.2, dash: true, label: "unreleased" },
  connect: { density: 0.3, layers: 2, crossLinks: 0.1, dash: false, label: "endpoint" },
};

export function getBlueprintProfile(versionId) {
  return blueprintProfiles[versionId] ?? blueprintProfiles["v1.0"];
}
