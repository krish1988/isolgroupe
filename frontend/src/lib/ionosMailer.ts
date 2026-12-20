import nodemailer from 'nodemailer';

export interface IonosMailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
}

export interface ContactEmailPayload {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface QuoteEmailPayload {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  postalCode?: string;
  city?: string;
  serviceType: string;
  propertyType?: string;
  surfaceArea?: number;
  budgetRange?: string;
  projectDetails: string;
}

export function getIonosMailConfig(): IonosMailConfig | null {
  const host = (process.env.IONOS_SMTP_HOST || 'smtp.ionos.fr').trim();
  const port = Number(process.env.IONOS_SMTP_PORT || '465');
  const secure = process.env.IONOS_SMTP_SECURE
    ? process.env.IONOS_SMTP_SECURE === 'true'
    : port === 465;
  const user = (process.env.IONOS_SMTP_USER || '').trim();
  const pass = (process.env.IONOS_SMTP_PASS || '').trim();

  if (!user || !pass) {
    return null;
  }

  const from = (process.env.IONOS_MAIL_FROM || `ISOL GROUPE <${user}>`).trim();
  const to = (process.env.IONOS_MAIL_TO || user).trim();

  return { host, port, secure, user, pass, from, to };
}

export function getPublicIonosMailStatus() {
  const host = (process.env.IONOS_SMTP_HOST || 'smtp.ionos.fr').trim();
  const port = Number(process.env.IONOS_SMTP_PORT || '465');
  const secure = process.env.IONOS_SMTP_SECURE
    ? process.env.IONOS_SMTP_SECURE === 'true'
    : port === 465;
  const user = (process.env.IONOS_SMTP_USER || '').trim();
  const hasPass = Boolean((process.env.IONOS_SMTP_PASS || '').trim());
  const to = (process.env.IONOS_MAIL_TO || user || 'contact@isolgroupe.fr').trim();

  const userMasked = user
    ? user.replace(/^([^@]{2})[^@]*(@.*)$/, '$1***$2')
    : null;

  return {
    provider: 'IONOS France SMTP',
    configured: Boolean(user && hasPass),
    host,
    port,
    secure,
    userMasked,
    hasPassword: hasPass,
    mailTo: to,
  };
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter(cfg: IonosMailConfig) {
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

function emailShell(title: string, badge: string, contentHtml: string): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#0d5bbd,#0a3f87);padding:24px 28px;color:#ffffff;">
      <div style="display:inline-block;background:rgba(255,255,255,0.16);padding:4px 12px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
        ${escapeHtml(badge)}
      </div>
      <h1 style="margin:12px 0 0;font-size:20px;font-weight:700;line-height:1.3;">${escapeHtml(title)}</h1>
      <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.85);">ISOL GROUPE — 1 rue du raisin, 68330 Huningue · 09 62 31 65 40</p>
    </div>
    <div style="padding:24px 28px;font-size:14px;line-height:1.6;">
      ${contentHtml}
    </div>
    <div style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
      Message transmis automatiquement via isolgroupe.fr (IONOS SMTP).
    </div>
  </div>
</body>
</html>`;
}

export async function sendContactEmails(payload: ContactEmailPayload): Promise<{
  sent: boolean;
  reason?: string;
  messageId?: string;
}> {
  const cfg = getIonosMailConfig();
  if (!cfg) {
    return { sent: false, reason: 'IONOS_SMTP_NOT_CONFIGURED' };
  }

  const transporter = createTransporter(cfg);

  const adminHtml = emailShell(
    `Nouveau message — ${payload.subject}`,
    'CONTACT SITE WEB',
    `
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:6px 0;color:#64748b;width:130px;">Référence</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.id || 'N/A')}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Nom</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.name)}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#0d5bbd;">${escapeHtml(payload.email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Téléphone</td><td style="padding:6px 0;">${escapeHtml(payload.phone || 'Non renseigné')}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Objet</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.subject)}</td></tr>
      </table>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;white-space:pre-wrap;">${escapeHtml(payload.message)}</div>
    `,
  );

  const info = await transporter.sendMail({
    from: cfg.from,
    to: cfg.to,
    replyTo: payload.email,
    subject: `[ISOL GROUPE] Contact : ${payload.subject} — ${payload.name}`,
    text: `Nouveau message de ${payload.name} (${payload.email}, ${payload.phone || 'N/A'})\nObjet: ${payload.subject}\n\n${payload.message}`,
    html: adminHtml,
  });

  // Send polite French confirmation to the visitor (non-fatal if visitor email rejects)
  if (payload.email && payload.email.includes('@')) {
    const clientHtml = emailShell(
      'Votre message a bien été reçu',
      'CONFIRMATION DE RÉCEPTION',
      `
        <p>Bonjour <strong>${escapeHtml(payload.name)}</strong>,</p>
        <p>Nous vous confirmons la bonne réception de votre demande concernant <strong>${escapeHtml(payload.subject)}</strong>.</p>
        <p>Notre bureau technique à Huningue étudie votre message et vous répondra sous <strong>24h ouvrées</strong>.</p>
        <p style="margin-top:20px;">Pour une urgence, vous pouvez nous joindre au <strong>09 62 31 65 40</strong>.</p>
        <p style="margin-top:16px;">Cordialement,<br/><strong>L’équipe ISOL GROUPE</strong></p>
      `,
    );

    await transporter
      .sendMail({
        from: cfg.from,
        to: payload.email,
        replyTo: cfg.to,
        subject: `ISOL GROUPE — Confirmation de votre demande (${payload.subject})`,
        text: `Bonjour ${payload.name},\n\nVotre message concernant "${payload.subject}" a bien été reçu. Notre équipe à Huningue vous répondra sous 24h ouvrées.\n\nISOL GROUPE — 09 62 31 65 40`,
        html: clientHtml,
      })
      .catch((err) => {
        console.error('[IONOS SMTP] Client confirmation failed:', err);
      });
  }

  return { sent: true, messageId: info.messageId };
}

export async function sendQuoteEmails(payload: QuoteEmailPayload): Promise<{
  sent: boolean;
  reason?: string;
  messageId?: string;
}> {
  const cfg = getIonosMailConfig();
  if (!cfg) {
    return { sent: false, reason: 'IONOS_SMTP_NOT_CONFIGURED' };
  }

  const transporter = createTransporter(cfg);

  const adminHtml = emailShell(
    `Nouvelle demande de devis — ${payload.serviceType}`,
    'ESTIMATION & DEVIS',
    `
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:6px 0;color:#64748b;width:150px;">Dossier</td><td style="padding:6px 0;font-weight:700;color:#0d5bbd;">${escapeHtml(payload.id || 'N/A')}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Client</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.name)}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#0d5bbd;">${escapeHtml(payload.email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Téléphone</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.phone)}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Localisation</td><td style="padding:6px 0;">${escapeHtml([payload.address, payload.postalCode, payload.city].filter(Boolean).join(' ') || 'Non renseignée')}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Prestation</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.serviceType)}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Type de bien</td><td style="padding:6px 0;">${escapeHtml(payload.propertyType || 'Maison individuelle')}</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Surface estimée</td><td style="padding:6px 0;">${escapeHtml(payload.surfaceArea ?? 0)} m²</td></tr>
        <tr><td style="padding:6px 0;color:#64748b;">Fourchette estimée</td><td style="padding:6px 0;font-weight:700;color:#16a34a;">${escapeHtml(payload.budgetRange || 'Non spécifié')}</td></tr>
      </table>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;white-space:pre-wrap;">${escapeHtml(payload.projectDetails)}</div>
    `,
  );

  const info = await transporter.sendMail({
    from: cfg.from,
    to: cfg.to,
    replyTo: payload.email,
    subject: `[ISOL GROUPE] Devis ${payload.serviceType} (${payload.surfaceArea ?? 0} m²) — ${payload.name}`,
    text: `Nouveau dossier devis ${payload.id || ''}\nClient: ${payload.name} | ${payload.email} | ${payload.phone}\nPrestation: ${payload.serviceType} (${payload.surfaceArea ?? 0} m²)\nBudget estimé: ${payload.budgetRange || 'N/A'}\nVille: ${payload.postalCode || ''} ${payload.city || ''}\n\n${payload.projectDetails}`,
    html: adminHtml,
  });

  if (payload.email && payload.email.includes('@')) {
    const clientHtml = emailShell(
      `Votre dossier d’estimation (${payload.id || 'ISOL GROUPE'})`,
      'CONFIRMATION DEVIS GRATUIT',
      `
        <p>Bonjour <strong>${escapeHtml(payload.name)}</strong>,</p>
        <p>Merci pour votre demande d’estimation pour <strong>${escapeHtml(payload.serviceType)}</strong> (${escapeHtml(payload.surfaceArea ?? 0)} m²).</p>
        <p style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:12px 16px;color:#166534;">
          <strong>Fourchette indicative :</strong> ${escapeHtml(payload.budgetRange || 'En cours d’étude')}
        </p>
        <p>Notre métreur basé à Huningue prendra contact avec vous sous <strong>24h ouvrées</strong> pour planifier une visite technique gratuite.</p>
        <p style="margin-top:16px;">Cordialement,<br/><strong>L’équipe ISOL GROUPE</strong> · 09 62 31 65 40</p>
      `,
    );

    await transporter
      .sendMail({
        from: cfg.from,
        to: payload.email,
        replyTo: cfg.to,
        subject: `ISOL GROUPE — Confirmation de votre demande de devis (${payload.serviceType})`,
        text: `Bonjour ${payload.name},\n\nVotre demande de devis pour ${payload.serviceType} (${payload.surfaceArea ?? 0} m²) a bien été enregistrée. Fourchette indicative : ${payload.budgetRange || 'En étude'}.\nNotre équipe à Huningue vous contactera sous 24h ouvrées.\n\nISOL GROUPE — 09 62 31 65 40`,
        html: clientHtml,
      })
      .catch((err) => {
        console.error('[IONOS SMTP] Quote client confirmation failed:', err);
      });
  }

  return { sent: true, messageId: info.messageId };
}

export async function verifyAndSendTestEmail(targetTo?: string): Promise<{
  ok: boolean;
  messageId?: string;
  to?: string;
  error?: string;
}> {
  const cfg = getIonosMailConfig();
  if (!cfg) {
    return {
      ok: false,
      error: 'Variables IONOS_SMTP_USER et IONOS_SMTP_PASS non configurées sur Vercel.',
    };
  }

  const transporter = createTransporter(cfg);
  await transporter.verify();

  const recipient = (targetTo || cfg.to).trim();
  const info = await transporter.sendMail({
    from: cfg.from,
    to: recipient,
    subject: '[ISOL GROUPE] Test de connexion IONOS SMTP réussi',
    text: `La connexion SMTP IONOS (${cfg.host}:${cfg.port}) de votre application isolgroupe.vercel.app est opérationnelle.`,
    html: emailShell(
      'Connexion IONOS Mail opérationnelle',
      'TEST SMTP RÉUSSI',
      `<p>Votre site <strong>ISOL GROUPE</strong> est bien connecté à votre boîte mail IONOS (<code>${escapeHtml(cfg.host)}:${cfg.port}</code>).</p>
       <p>Toutes les demandes de contact et de devis seront désormais reçues directement dans votre messagerie.</p>`,
    ),
  });

  return { ok: true, messageId: info.messageId, to: recipient };
}
