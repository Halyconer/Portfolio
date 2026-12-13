// In dev, route through the Vite proxy (see vite.config.ts) so Origin/Referer
// get spoofed to the production origin and Flask's auth check passes.
// In prod, call the configured API URL (override via VITE_API_URL env var).
const PROD_DEFAULT = 'https://api.adrianeddy.com'

export const API_BASE_URL = import.meta.env.DEV
    ? '/api'
    : (import.meta.env.VITE_API_URL ?? PROD_DEFAULT)

// /demo signs visitors into the shared Demo account; ?from= is logged on the
// Pi so visits from this site can be told apart from LinkedIn and others.
export const TRAINING_DEMO_URL =
    'https://training.adrianeddy.com/demo?from=site'
