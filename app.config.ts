// Top-level client config for this project. Reads Vite env (VITE_-prefixed,
// from .env) and is injected into the framework at boot — the Vite plugin's
// virtual entry imports this as the default export. The framework never reads
// env directly.
//
// Nothing here is a secret. Warehouse credentials live only in .env and are
// read exclusively by the Python server. These values just tell the app where
// the server is and how fresh it wants data by default.

import type { BIConfig } from "@metric-layer/react";

const env = import.meta.env;

const host = env.VITE_SL_HOST || "localhost";
const port = env.VITE_SL_PORT || "4000";

const config: BIConfig = {
  serverUrl: env.VITE_SL_SERVER_URL || `http://${host}:${port}`,
  // Freshness policy: relative ("6h") or a browser-local calendar boundary
  // ("yesterday" / "this week" / "this month"). Defaults to "yesterday" —
  // refetch once per local day, which matches a "last N complete days" range.
  freshness: env.VITE_SL_FRESHNESS || "yesterday",
  includeZeroInYAxis: true,
  // Default source (dbt project) widgets query unless a Dashboard or widget
  // names its own. Falls back to the server's DEFAULT_SOURCE when unset.
  source: env.VITE_DEFAULT_SOURCE || undefined,
};

export default config;
