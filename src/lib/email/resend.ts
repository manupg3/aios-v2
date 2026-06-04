import { Resend } from 'resend';

let cached: Resend | null = null;

export function resendClient(): Resend | null {
  if (cached) return cached;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  cached = new Resend(apiKey);
  return cached;
}

/**
 * `from` defaults to hola@aioshq.cloud — override with RESEND_FROM_EMAIL once
 * a different sender is verified in the Resend dashboard.
 */
export function defaultFromAddress(): string {
  return process.env.RESEND_FROM_EMAIL ?? 'Aios <hola@aioshq.cloud>';
}
