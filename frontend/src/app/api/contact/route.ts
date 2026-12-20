import { metric } from '@vercel/functions';
import { sendContactEmails } from '@/lib/ionosMailer';

const SUPABASE_API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  'https://itdihktltzmoulmdbkeh.supabase.co/functions/v1/api'
).replace(/\/$/, '');

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const phone = String(body?.phone || '').trim();
    const subject = String(body?.subject || 'Demande de renseignement').trim();
    const message = String(body?.message || '').trim();

    if (!name || !email || !message) {
      return Response.json(
        { message: 'Veuillez renseigner votre nom, email et message.' },
        { status: 400 },
      );
    }

    // 1. Persist contact in Supabase Postgres
    let savedId: string | undefined;
    let savedMessage =
      'Merci ! Votre message a bien été enregistré. Notre équipe à Huningue vous répondra sous 24h ouvrées.';
    let contactRecord: Record<string, unknown> | undefined;

    try {
      const dbRes = await fetch(`${SUPABASE_API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      if (dbRes.ok) {
        const dbData = await dbRes.json();
        savedId = dbData?.contact?.id;
        savedMessage = dbData?.message || savedMessage;
        contactRecord = dbData?.contact;
      } else {
        console.error('[POST /api/contact] Supabase persist failed:', dbRes.status);
      }
    } catch (dbErr) {
      console.error('[POST /api/contact] Supabase persist error:', dbErr);
    }

    // 2. Send email via IONOS France SMTP (smtp.ionos.fr)
    let emailSent = false;
    let emailStatus = 'skipped';
    const mailStart = performance.now();

    try {
      const mailRes = await sendContactEmails({
        id: savedId,
        name,
        email,
        phone,
        subject,
        message,
      });
      emailSent = mailRes.sent;
      emailStatus = mailRes.sent ? 'sent' : mailRes.reason || 'not_configured';
      metric('email.sent', 1, {
        type: 'contact',
        outcome: mailRes.sent ? 'success' : 'skipped',
      });
    } catch (mailErr) {
      emailStatus = 'error';
      console.error('[POST /api/contact] IONOS SMTP send error:', mailErr);
      metric('email.sent', 1, { type: 'contact', outcome: 'error' });
    } finally {
      metric('email.duration_ms', Math.round(performance.now() - mailStart), {
        type: 'contact',
        outcome: emailStatus,
      });
    }

    metric('contact.submitted', 1, { outcome: 'success' });

    return Response.json(
      {
        success: true,
        message: savedMessage,
        contact: contactRecord,
        emailSent,
        emailStatus,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('[POST /api/contact] Unexpected error:', error);
    metric('contact.submitted', 1, { outcome: 'error' });
    return Response.json(
      { message: "Erreur lors de l'envoi de votre message." },
      { status: 500 },
    );
  } finally {
    metric('contact.duration_ms', Math.round(performance.now() - startedAt), {
      route: 'contact',
    });
  }
}
