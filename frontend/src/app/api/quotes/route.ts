import { metric } from '@vercel/functions';
import { sendQuoteEmails } from '@/lib/ionosMailer';

const SUPABASE_API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  'https://itdihktltzmoulmdbkeh.supabase.co/functions/v1/api'
).replace(/\/$/, '');

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const body = await request.json();
    const payload = {
      name: String(body?.name || '').trim(),
      email: String(body?.email || '').trim(),
      phone: String(body?.phone || '').trim(),
      address: String(body?.address || '').trim(),
      postalCode: String(body?.postalCode || '').trim(),
      city: String(body?.city || '').trim(),
      serviceType: String(body?.serviceType || 'Isolation Thermique (ITE)').trim(),
      propertyType: String(body?.propertyType || 'Maison individuelle').trim(),
      surfaceArea: Number(body?.surfaceArea || 0),
      budgetRange: String(body?.budgetRange || 'Non spécifié').trim(),
      projectDetails: String(body?.projectDetails || '').trim(),
    };

    if (!payload.name || !payload.email || !payload.phone) {
      return Response.json(
        { message: 'Veuillez renseigner votre nom, email et téléphone.' },
        { status: 400 },
      );
    }

    // 1. Persist quote in Supabase Postgres
    let savedId: string | undefined;
    let savedMessage =
      "Votre dossier a été transmis à notre bureau d'études à Huningue. Réponse sous 24h ouvrées.";
    let quoteRecord: Record<string, unknown> | undefined;

    try {
      const dbRes = await fetch(`${SUPABASE_API_BASE}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (dbRes.ok) {
        const dbData = await dbRes.json();
        savedId = dbData?.quote?.id;
        savedMessage = dbData?.message || savedMessage;
        quoteRecord = dbData?.quote;
      } else {
        console.error('[POST /api/quotes] Supabase persist failed:', dbRes.status);
      }
    } catch (dbErr) {
      console.error('[POST /api/quotes] Supabase persist error:', dbErr);
    }

    // 2. Send quote dossier email via IONOS France SMTP
    let emailSent = false;
    let emailStatus = 'skipped';
    const mailStart = performance.now();

    try {
      const mailRes = await sendQuoteEmails({
        id: savedId,
        ...payload,
      });
      emailSent = mailRes.sent;
      emailStatus = mailRes.sent ? 'sent' : mailRes.reason || 'not_configured';
      metric('email.sent', 1, {
        type: 'quote',
        outcome: mailRes.sent ? 'success' : 'skipped',
      });
    } catch (mailErr) {
      emailStatus = 'error';
      console.error('[POST /api/quotes] IONOS SMTP send error:', mailErr);
      metric('email.sent', 1, { type: 'quote', outcome: 'error' });
    } finally {
      metric('email.duration_ms', Math.round(performance.now() - mailStart), {
        type: 'quote',
        outcome: emailStatus,
      });
    }

    metric('quote.submitted', 1, { outcome: 'success' });

    return Response.json(
      {
        success: true,
        message: savedMessage,
        quote: quoteRecord || { id: savedId || `ISOL-${Date.now()}` },
        emailSent,
        emailStatus,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('[POST /api/quotes] Unexpected error:', error);
    metric('quote.submitted', 1, { outcome: 'error' });
    return Response.json(
      { message: "Erreur lors de l'enregistrement de votre demande." },
      { status: 500 },
    );
  } finally {
    metric('quote.duration_ms', Math.round(performance.now() - startedAt), {
      route: 'quotes',
    });
  }
}
