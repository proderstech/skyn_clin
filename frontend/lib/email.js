import { Resend } from 'resend';

// ── Lazy Resend client — created on demand, not at module load time ───────────
// This prevents a missing RESEND_API_KEY from crashing the entire module
// and bringing down the serverless function on cold start.
function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

// ── Read env vars as functions so they're always fresh ────────────────────────
const ADMIN_EMAIL    = () => process.env.ADMIN_EMAIL;
const FROM_EMAIL     = () => process.env.FROM_EMAIL    || 'SkynClin <onboarding@resend.dev>';
const CLINIC_PHONE   = () => process.env.CLINIC_PHONE  || 'Contact us via website';
const CLINIC_ADDRESS = () => process.env.CLINIC_ADDRESS || 'SkynClin Aesthetics Clinic';

// ── Shared branded styles ─────────────────────────────────────────────────────
const baseStyles = `
  body { font-family: 'Georgia', 'Times New Roman', serif; background: #f9f7f4; margin: 0; padding: 0; color: #333; }
  .container { max-width: 600px; margin: 32px auto; background: #ffffff; border-top: 4px solid #c9a84c; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
  .header { background: #0f1113; padding: 28px 40px; }
  .header h1 { color: #c9a84c; font-size: 20px; margin: 0; letter-spacing: 4px; text-transform: uppercase; font-weight: normal; }
  .header p { color: #7a7a7a; font-size: 11px; margin: 4px 0 0; letter-spacing: 2px; text-transform: uppercase; }
  .body { padding: 40px; }
  .footer { background: #f9f7f4; border-top: 1px solid #ede8db; padding: 20px 40px; text-align: center; font-size: 11px; color: #aaa; letter-spacing: 1px; }
`;

// ─────────────────────────────────────────────────────────────────────────────
//  Admin Notification Email
// ─────────────────────────────────────────────────────────────────────────────
export async function sendAdminNotification(lead) {
  if (!process.env.RESEND_API_KEY || !ADMIN_EMAIL()) {
    console.warn('[email] Skipping admin notification — RESEND_API_KEY or ADMIN_EMAIL not set.');
    return;
  }

  const submittedAt = new Date(lead.createdAt).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
  <style>
    ${baseStyles}
    .badge { display: inline-block; background: #c9a84c; color: #fff; font-size: 10px; letter-spacing: 3px; text-transform: uppercase; padding: 5px 14px; margin-bottom: 28px; }
    .section-title { font-size: 11px; color: #c9a84c; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 12px; border-bottom: 1px solid #f0e8cc; padding-bottom: 8px; }
    table.details { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    table.details td { padding: 12px 0; border-bottom: 1px solid #f5f0e8; font-size: 14px; vertical-align: top; }
    table.details td.label { color: #999; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; width: 36%; padding-right: 12px; }
    table.details td.value { color: #0f1113; font-weight: 500; }
    .message-box { background: #f9f7f4; border-left: 3px solid #c9a84c; padding: 16px 20px; font-size: 14px; color: #555; line-height: 1.7; margin-top: 8px; }
    .status-tag { display: inline-block; background: #e8f5e9; color: #2e7d32; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; padding: 4px 10px; border-radius: 2px; }
  </style></head>
  <body>
    <div class="container">
      <div class="header">
        <h1>SkynClin</h1>
        <p>New Consultation Request</p>
      </div>
      <div class="body">
        <span class="badge">&#128276; New Lead</span>

        <p class="section-title">Patient Information</p>
        <table class="details">
          <tr><td class="label">Full Name</td><td class="value">${lead.name}</td></tr>
          <tr><td class="label">Email</td><td class="value"><a href="mailto:${lead.email}" style="color:#c9a84c">${lead.email}</a></td></tr>
          <tr><td class="label">Phone</td><td class="value"><a href="tel:${lead.phone}" style="color:#c9a84c">${lead.phone}</a></td></tr>
        </table>

        <p class="section-title">Consultation Details</p>
        <table class="details">
          <tr><td class="label">Treatment</td><td class="value">${lead.treatment}</td></tr>
          <tr><td class="label">Status</td><td class="value"><span class="status-tag">${lead.status}</span></td></tr>
          <tr><td class="label">Lead ID</td><td class="value" style="font-size:12px;color:#999">${lead._id}</td></tr>
          <tr><td class="label">Submitted</td><td class="value" style="font-size:13px">${submittedAt} IST</td></tr>
        </table>

        ${lead.message ? `
        <p class="section-title">Message from Patient</p>
        <div class="message-box">${lead.message}</div>
        ` : ''}
      </div>
      <div class="footer">SKYNCLIN AESTHETICS &nbsp;&bull;&nbsp; LEAD MANAGEMENT SYSTEM</div>
    </div>
  </body></html>`;

  const { error } = await getResend().emails.send({
    from: FROM_EMAIL(),
    to: ADMIN_EMAIL(),
    subject: `🆕 New Consultation: ${lead.treatment} — ${lead.name}`,
    html,
  });

  if (error) throw new Error(error.message);
}

// ─────────────────────────────────────────────────────────────────────────────
//  Customer Confirmation Email
// ─────────────────────────────────────────────────────────────────────────────
export async function sendCustomerConfirmation(lead) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('[email] Skipping customer confirmation — RESEND_API_KEY not set.');
    return;
  }

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
  <style>
    ${baseStyles}
    .hero { text-align: center; padding: 16px 0 32px; }
    .hero .icon { font-size: 52px; margin-bottom: 12px; display: block; }
    .hero h2 { color: #0f1113; font-size: 24px; font-weight: normal; margin: 0 0 12px; letter-spacing: 1px; }
    .hero p { color: #666; font-size: 14px; line-height: 1.8; max-width: 420px; margin: 0 auto; }
    .highlight { color: #c9a84c; font-weight: 600; }
    .detail-card { background: #f9f7f4; border: 1px solid #e8dfc0; border-radius: 2px; padding: 20px 24px; margin: 28px 0; }
    .detail-card p { margin: 6px 0; font-size: 13px; color: #555; }
    .detail-card .ref { font-size: 11px; color: #bbb; letter-spacing: 1px; margin-top: 8px; }
    .divider { border: none; border-top: 1px solid #ede8db; margin: 24px 0; }
    .contact-section { text-align: center; margin-top: 16px; }
    .contact-section p { font-size: 13px; color: #888; margin: 4px 0; }
  </style></head>
  <body>
    <div class="container">
      <div class="header">
        <h1>SkynClin</h1>
        <p>Aesthetics &amp; Wellness</p>
      </div>
      <div class="body">
        <div class="hero">
          <span class="icon">✨</span>
          <h2>Your Journey Begins, ${lead.name.split(' ')[0]}</h2>
          <p>Thank you for reaching out. We have received your consultation request and our clinical experts will be in touch within <span class="highlight">24 hours</span>.</p>
        </div>

        <div class="detail-card">
          <p><strong>Treatment of Interest:</strong> ${lead.treatment}</p>
          <p><strong>Submitted:</strong> ${new Date(lead.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
          <p class="ref">Reference: ${lead._id}</p>
        </div>

        <hr class="divider">

        <div class="contact-section">
          <p style="font-size:11px;letter-spacing:2px;color:#c9a84c;text-transform:uppercase;margin-bottom:8px">Get in Touch</p>
          <p>${CLINIC_PHONE()}</p>
          <p>${CLINIC_ADDRESS()}</p>
        </div>
      </div>
      <div class="footer">SKYNCLIN AESTHETICS &nbsp;&bull;&nbsp; YOUR BEAUTY, OUR EXPERTISE</div>
    </div>
  </body></html>`;

  const { error } = await getResend().emails.send({
    from: FROM_EMAIL(),
    to: lead.email,
    subject: `Your SkynClin Consultation — ${lead.treatment}`,
    html,
  });

  if (error) throw new Error(error.message);
}

// ─────────────────────────────────────────────────────────────────────────────
//  Daily Backup Email (CSV attachment)
// ─────────────────────────────────────────────────────────────────────────────
export async function sendBackupEmail(csvContent, date, count) {
  if (!process.env.RESEND_API_KEY || !ADMIN_EMAIL()) {
    console.warn('[email] Skipping backup email — RESEND_API_KEY or ADMIN_EMAIL not set.');
    return;
  }

  const { error } = await getResend().emails.send({
    from: FROM_EMAIL(),
    to: ADMIN_EMAIL(),
    subject: `📊 SkynClin Daily Backup — ${date} (${count} leads)`,
    html: `
      <div style="font-family:sans-serif;max-width:500px;margin:32px auto;padding:24px;border:1px solid #e8dfc0;border-top:4px solid #c9a84c;">
        <h2 style="color:#0f1113;margin:0 0 8px">Daily Lead Backup</h2>
        <p style="color:#666;font-size:14px">Your SkynClin daily backup for <strong>${date}</strong> is attached.</p>
        <p style="color:#666;font-size:14px">Total records: <strong>${count}</strong></p>
        <p style="font-size:12px;color:#aaa;margin-top:24px">This is an automated backup from SkynClin Lead Management System.</p>
      </div>`,
    attachments: [
      {
        filename: `skynclin_leads_${date}.csv`,
        content: Buffer.from(csvContent).toString('base64'),
      },
    ],
  });

  if (error) throw new Error(error.message);
}
