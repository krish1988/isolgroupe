import { metric } from '@vercel/functions';
import {
  getPublicIonosMailStatus,
  verifyAndSendTestEmail,
} from '@/lib/ionosMailer';

const SUPABASE_API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  'https://itdihktltzmoulmdbkeh.supabase.co/functions/v1/api'
).replace(/\/$/, '');

export async function GET() {
  return Response.json(getPublicIonosMailStatus());
}

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const email = request.headers.get('x-admin-email') || '';
    const password = request.headers.get('x-admin-pass') || '';

    const authRes = await fetch(`${SUPABASE_API_BASE}/gallery/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const authJson = await authRes.json().catch(() => ({ valid: false }));
    if (!authJson?.valid) {
      return Response.json(
        { ok: false, error: 'Authentification administrateur requise.' },
        { status: 401 },
      );
    }

    const body = await request.json().catch(() => ({}));
    const result = await verifyAndSendTestEmail(
      typeof body?.to === 'string' ? body.to : undefined,
    );

    metric('email.test', 1, { outcome: result.ok ? 'success' : 'error' });
    return Response.json(result, { status: result.ok ? 200 : 502 });
  } catch (error) {
    console.error('[POST /api/mail/status] SMTP test error:', error);
    metric('email.test', 1, { outcome: 'error' });
    return Response.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : 'Erreur lors du test SMTP IONOS.',
      },
      { status: 502 },
    );
  } finally {
    metric('email.test_duration_ms', Math.round(performance.now() - startedAt), {
      route: 'mail_status',
    });
  }
}
