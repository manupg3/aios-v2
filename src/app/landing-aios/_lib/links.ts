/**
 * The portal app lives on the `app.aioshq.cloud` subdomain — the proxy
 * rewrites `/login`, `/signup`, etc. on that host into the `/portal-hub/*`
 * folder. Linking from the landing (aioshq.cloud) needs the absolute URL
 * so the user actually crosses subdomains. Override with
 * `NEXT_PUBLIC_PORTAL_URL` in local/preview environments.
 */
const PORTAL_BASE = process.env.NEXT_PUBLIC_PORTAL_URL ?? 'https://app.aioshq.cloud';

export const PORTAL_LOGIN_URL = `${PORTAL_BASE}/login`;
export const PORTAL_SIGNUP_URL = `${PORTAL_BASE}/signup`;
