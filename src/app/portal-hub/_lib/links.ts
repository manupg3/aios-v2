/**
 * The public booking page lives on the landing domain (aioshq.cloud), not the
 * portal subdomain. We hard-code an absolute URL so the link survives whether
 * the user is on app.aioshq.cloud or aioshq.cloud/portal-hub. Override with
 * NEXT_PUBLIC_LANDING_URL in dev/staging when needed.
 */
const LANDING_BASE = process.env.NEXT_PUBLIC_LANDING_URL ?? 'https://aioshq.cloud';

export const BOOKING_URL = `${LANDING_BASE}/agendar`;
