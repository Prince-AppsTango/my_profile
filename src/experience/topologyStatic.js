/**
 * Step 2 — static hand-placed engineering topology.
 * Coordinates are normalized 0–1 within the canvas frame.
 * No random generation. No force layout.
 */

/** @type {{ id: string, label: string, x: number, y: number }[]} */
export const NODES = [
  // —— Primary spine (matches design tree) ——
  { id: "client", label: "CLIENT", x: 0.5, y: 0.08 },
  { id: "flutter", label: "FLUTTER", x: 0.42, y: 0.16 },
  { id: "rn", label: "RN", x: 0.58, y: 0.16 },
  { id: "api", label: "API", x: 0.5, y: 0.26 },
  { id: "auth", label: "AUTH", x: 0.34, y: 0.36 },
  { id: "products", label: "PRODUCTS", x: 0.66, y: 0.36 },
  { id: "repo", label: "REPO", x: 0.34, y: 0.46 },
  { id: "cache", label: "CACHE", x: 0.66, y: 0.46 },
  { id: "sqlite", label: "SQLITE", x: 0.34, y: 0.56 },
  { id: "firebase", label: "FIREBASE", x: 0.66, y: 0.56 },
  { id: "notify", label: "NOTIFY", x: 0.34, y: 0.66 },
  { id: "analytics", label: "ANALYTICS", x: 0.66, y: 0.66 },
  { id: "sync", label: "SYNC", x: 0.5, y: 0.76 },

  // —— Client / mobile wing ——
  { id: "bloc", label: "BLOC", x: 0.28, y: 0.16 },
  { id: "dart", label: "DART", x: 0.22, y: 0.22 },
  { id: "redux", label: "REDUX", x: 0.72, y: 0.16 },
  { id: "saga", label: "SAGA", x: 0.78, y: 0.22 },

  // —— API / edge ——
  { id: "gateway", label: "GATEWAY", x: 0.5, y: 0.2 },
  { id: "cdn", label: "CDN", x: 0.18, y: 0.3 },
  { id: "rate", label: "RATE", x: 0.82, y: 0.3 },

  // —— Auth branch ——
  { id: "cognito", label: "COGNITO", x: 0.2, y: 0.4 },
  { id: "jwt", label: "JWT", x: 0.22, y: 0.5 },
  { id: "session", label: "SESSION", x: 0.18, y: 0.58 },

  // —— Data / products branch ——
  { id: "postgres", label: "POSTGRES", x: 0.8, y: 0.46 },
  { id: "redis", label: "REDIS", x: 0.82, y: 0.56 },
  { id: "s3", label: "S3", x: 0.8, y: 0.66 },

  // —— Sync / workers ——
  { id: "queue", label: "QUEUE", x: 0.42, y: 0.84 },
  { id: "worker", label: "WORKER", x: 0.58, y: 0.84 },
  { id: "cron", label: "CRON", x: 0.5, y: 0.9 },

  // —— Cloud / platforms ——
  { id: "icloud", label: "ICLOUD", x: 0.78, y: 0.76 },
  { id: "fcm", label: "FCM", x: 0.22, y: 0.72 },
  { id: "web", label: "WEB", x: 0.12, y: 0.16 },
  { id: "admin", label: "ADMIN", x: 0.88, y: 0.16 },

  // —— Observability ——
  { id: "sentry", label: "SENTRY", x: 0.88, y: 0.4 },
  { id: "logs", label: "LOGS", x: 0.12, y: 0.46 },
  { id: "metrics", label: "METRICS", x: 0.12, y: 0.66 },

  // —— Payments / extras ——
  { id: "billing", label: "BILLING", x: 0.88, y: 0.56 },
  { id: "socket", label: "SOCKET", x: 0.42, y: 0.32 },
  { id: "hive", label: "HIVE", x: 0.26, y: 0.56 },
];

/** Manual connections — only architecturally valid edges */
export const EDGES = [
  // Primary tree
  ["client", "flutter"],
  ["client", "rn"],
  ["flutter", "api"],
  ["rn", "api"],
  ["client", "gateway"],
  ["gateway", "api"],
  ["api", "auth"],
  ["api", "products"],
  ["auth", "repo"],
  ["products", "cache"],
  ["repo", "sqlite"],
  ["cache", "firebase"],
  ["sqlite", "notify"],
  ["firebase", "analytics"],
  ["notify", "sync"],
  ["analytics", "sync"],

  // Mobile wing
  ["bloc", "flutter"],
  ["dart", "flutter"],
  ["redux", "rn"],
  ["saga", "rn"],
  ["flutter", "hive"],
  ["hive", "sqlite"],

  // Edge / API
  ["cdn", "gateway"],
  ["rate", "gateway"],
  ["api", "socket"],
  ["socket", "sync"],

  // Auth
  ["auth", "cognito"],
  ["cognito", "jwt"],
  ["jwt", "session"],
  ["session", "repo"],

  // Data
  ["cache", "redis"],
  ["products", "postgres"],
  ["postgres", "s3"],
  ["firebase", "s3"],

  // Sync / workers
  ["sync", "queue"],
  ["sync", "worker"],
  ["queue", "cron"],
  ["worker", "cron"],

  // Cloud
  ["firebase", "icloud"],
  ["notify", "fcm"],
  ["icloud", "sync"],

  // Platforms
  ["web", "client"],
  ["web", "api"],
  ["admin", "api"],
  ["admin", "products"],

  // Observability
  ["api", "sentry"],
  ["sentry", "logs"],
  ["logs", "metrics"],
  ["metrics", "sync"],

  // Billing
  ["products", "billing"],
  ["billing", "firebase"],
];
