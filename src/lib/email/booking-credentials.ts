import { resendClient, defaultFromAddress } from './resend';

type SendArgs = {
  to: string;
  name: string;
  email: string;
  password: string;
  loginUrl: string;
  callDateTime: string;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function buildHtml({ name, email, password, loginUrl, callDateTime }: Omit<SendArgs, 'to'>) {
  const first = name.split(/\s+/)[0] || 'Hola';
  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:0;background:#f5f5f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0a0a0a;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#f5f5f3;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;background:#ffffff;border:1px solid #e6e6e3;border-radius:14px;overflow:hidden;">
            <tr>
              <td style="padding:32px 32px 0;">
                <div style="font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#8a8a82;">Aios</div>
                <h1 style="margin:14px 0 8px;font-size:24px;letter-spacing:-0.02em;font-weight:600;">¡Hola ${escapeHtml(first)}, tu acceso está listo!</h1>
                <p style="margin:0;font-size:15px;line-height:1.55;color:#3a3a36;">
                  Tu consultoría está reservada para el <strong>${escapeHtml(callDateTime)}</strong>.
                  Mientras tanto, te creamos una cuenta en el portal Aios con estos datos:
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 32px 0;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafaf8;border:1px solid #e6e6e3;border-radius:10px;">
                  <tr>
                    <td style="padding:14px 18px;border-bottom:1px solid #e6e6e3;">
                      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#8a8a82;font-weight:600;">Email</div>
                      <div style="font-size:15px;color:#0a0a0a;margin-top:2px;">${escapeHtml(email)}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 18px;">
                      <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#8a8a82;font-weight:600;">Contraseña</div>
                      <div style="font-size:15px;font-family:'SF Mono',Menlo,Consolas,monospace;color:#0a0a0a;margin-top:2px;letter-spacing:0.02em;">${escapeHtml(password)}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:22px 32px 8px;">
                <a href="${escapeHtml(loginUrl)}"
                   style="display:inline-block;background:#0a0a0a;color:#ffffff;text-decoration:none;padding:13px 26px;border-radius:10px;font-size:14px;font-weight:600;">
                  Entrar al portal
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:6px 32px 22px;">
                <p style="margin:0;font-size:12px;color:#8a8a82;line-height:1.55;">
                  Te recomendamos cambiar la contraseña la primera vez que entrés (Perfil → Cambiar contraseña).
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;background:#fafaf8;border-top:1px solid #e6e6e3;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#3a3a36;">Lo que vas a encontrar en el portal — todo gratis</p>
                <p style="margin:0;font-size:12px;line-height:1.55;color:#8a8a82;">
                  · Calculadora de retorno con 6 casos reales por industria<br>
                  · Biblioteca de casos de éxito filtrable por industria<br>
                  · El detalle de tu consultoría agendada
                </p>
              </td>
            </tr>
          </table>
          <p style="margin:18px 0 0;font-size:11px;color:#a8a8a0;text-align:center;">
            Si no agendaste una consultoría con Aios, ignorá este mail.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildText({ name, email, password, loginUrl, callDateTime }: Omit<SendArgs, 'to'>) {
  const first = name.split(/\s+/)[0] || 'Hola';
  return [
    `¡Hola ${first}!`,
    '',
    `Tu consultoría está reservada para el ${callDateTime}.`,
    'Te creamos una cuenta en el portal Aios con estos datos:',
    '',
    `Email:      ${email}`,
    `Contraseña: ${password}`,
    '',
    `Entrá al portal: ${loginUrl}`,
    '',
    'Te recomendamos cambiar la contraseña la primera vez que entrés (Perfil → Cambiar contraseña).',
    '',
    'Lo que vas a encontrar adentro, todo gratis:',
    '· Calculadora de retorno con 6 casos reales por industria',
    '· Biblioteca de casos de éxito filtrable por industria',
    '· El detalle de tu consultoría agendada',
    '',
    'Si no agendaste una consultoría con Aios, ignorá este mail.',
  ].join('\n');
}

export async function sendBookingCredentialsEmail(args: SendArgs): Promise<{ ok: boolean; error?: string }> {
  const client = resendClient();
  if (!client) {
    return { ok: false, error: 'RESEND_API_KEY not configured' };
  }
  try {
    const { error } = await client.emails.send({
      from: defaultFromAddress(),
      to: args.to,
      subject: 'Tu acceso al portal Aios',
      html: buildHtml(args),
      text: buildText(args),
    });
    if (error) {
      console.error('[sendBookingCredentialsEmail]', error);
      return { ok: false, error: error.message ?? 'send failed' };
    }
    return { ok: true };
  } catch (err) {
    console.error('[sendBookingCredentialsEmail] threw:', err);
    return { ok: false, error: err instanceof Error ? err.message : 'unknown error' };
  }
}
