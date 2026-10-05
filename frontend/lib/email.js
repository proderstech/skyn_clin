/**
 * lib/email.js
 *
 * Browser-side email helpers using EmailJS (@emailjs/browser).
 * No backend required — emails are sent directly from the client.
 *
 * Required VITE_ environment variables (set in .env.local):
 *   VITE_EMAILJS_SERVICE_ID      — Your EmailJS Service ID
 *   VITE_EMAILJS_TEMPLATE_OWNER  — Template ID sent to clinic owner/admin
 *   VITE_EMAILJS_TEMPLATE_CLIENT — Template ID sent to the patient/client
 *   VITE_EMAILJS_PUBLIC_KEY      — Your EmailJS Public Key
 *
 * OWNER template: set the owner's email in the EmailJS dashboard "To Email" field.
 * CLIENT template: {{to_email}} and {{to_name}} are filled at runtime from the form.
 *
 * Template variables:
 *   {{from_name}}      — sender label
 *   {{patient_name}}   — patient's full name
 *   {{patient_email}}  — patient's email
 *   {{patient_phone}}  — patient's phone
 *   {{treatment}}      — treatment of interest
 *   {{message}}        — optional message from patient
 *   {{submitted_at}}   — formatted submission timestamp (IST)
 *   {{reference_id}}   — unique reference ID (e.g. SKN-1234567890)
 *   {{status}}         — lead status ("new")
 *   {{to_email}}       — [CLIENT only] patient's email (from form at runtime)
 *   {{to_name}}        — [CLIENT only] patient's first name (from form at runtime)
 */

import emailjs from '@emailjs/browser';

// ── Read credentials from VITE_ env vars (exposed to browser by Vite) ─────────
const SERVICE_ID       = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_OWNER   = import.meta.env.VITE_EMAILJS_TEMPLATE_OWNER;  // → clinic admin
const TEMPLATE_CLIENT  = import.meta.env.VITE_EMAILJS_TEMPLATE_CLIENT; // → patient
const PUBLIC_KEY       = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;


function checkConfig() {
  if (!SERVICE_ID || !TEMPLATE_OWNER || !TEMPLATE_CLIENT || !PUBLIC_KEY) {
    throw new Error(
      '[EmailJS] Missing credentials. Please set VITE_EMAILJS_SERVICE_ID, ' +
      'VITE_EMAILJS_TEMPLATE_OWNER, VITE_EMAILJS_TEMPLATE_CLIENT, and ' +
      'VITE_EMAILJS_PUBLIC_KEY in .env.local'
    );
  }
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'short',
  }) + ' IST';
}

// ─────────────────────────────────────────────────────────────────────────────
//  Admin Notification Email
//  Sends a new-lead alert to the clinic admin via EmailJS (browser-side).
// ─────────────────────────────────────────────────────────────────────────────
export async function sendAdminNotification(lead) {
  checkConfig();

  // NOTE: The owner's "To Email" is set directly inside the EmailJS template
  // on the emailjs.com dashboard — no env var needed here.
  const templateParams = {
    email_type:     'admin',
    from_name:      'SkynClin Lead System',
    patient_name:   lead.name,
    patient_email:  lead.email,
    patient_phone:  lead.phone,
    treatment:      lead.treatment,
    message:        lead.message || '—',
    submitted_at:   formatDate(lead.createdAt),
    reference_id:   lead._id || lead.id || 'N/A',
    status:         lead.status || 'new',
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_OWNER, templateParams, PUBLIC_KEY);
}

// ─────────────────────────────────────────────────────────────────────────────
//  Customer Confirmation Email
//  Sends a branded confirmation to the patient via EmailJS (browser-side).
// ─────────────────────────────────────────────────────────────────────────────
export async function sendCustomerConfirmation(lead) {
  checkConfig();

  const firstName = lead.name.split(' ')[0];

  const templateParams = {
    email_type:     'customer',
    to_email:       lead.email,
    to_name:        firstName,
    from_name:      'SkynClin Aesthetics',
    patient_name:   lead.name,
    patient_email:  lead.email,
    patient_phone:  lead.phone,
    treatment:      lead.treatment,
    message:        lead.message || '—',
    submitted_at:   formatDate(lead.createdAt),
    reference_id:   lead._id || lead.id || 'N/A',
    status:         lead.status || 'new',
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_CLIENT, templateParams, PUBLIC_KEY);
}
