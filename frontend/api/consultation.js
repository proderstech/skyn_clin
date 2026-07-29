/**
 * POST /api/consultation
 *
 * Handles the SkynClin consultation form submission.
 * Responsibilities:
 *  1. Validate all required fields
 *  2. Save the lead to MongoDB Atlas
 *  3. Send branded HTML notification email to admin (via Resend)
 *  4. Optionally send confirmation email to the customer
 *
 * This file is a Vercel Serverless Function — it runs on Vercel's
 * Node.js runtime, not in the browser.
 */

import { connectDB } from '../lib/db.js';
import Lead from '../lib/models/Lead.js';
import {
  sendAdminNotification,
  sendCustomerConfirmation,
} from '../lib/email.js';

// ── Simple in-memory rate limiter (resets on cold start) ─────────────────────
// For higher traffic, replace with Upstash Redis (@upstash/ratelimit).
const ipRequestMap = new Map();
const RATE_LIMIT = 5;       // max requests
const RATE_WINDOW = 10 * 60 * 1000; // 10 minutes in ms

function isRateLimited(ip) {
  const now = Date.now();
  const record = ipRequestMap.get(ip) || { count: 0, start: now };

  if (now - record.start > RATE_WINDOW) {
    // Window expired — reset
    ipRequestMap.set(ip, { count: 1, start: now });
    return false;
  }

  if (record.count >= RATE_LIMIT) return true;

  record.count += 1;
  ipRequestMap.set(ip, record);
  return false;
}

export default async function handler(req, res) {
  // ── CORS Headers ─────────────────────────────────────────────────────────
  const allowedOrigin = process.env.FRONTEND_URL || '*';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  // ── Rate Limiting ─────────────────────────────────────────────────────────
  const clientIp =
    req.headers['x-forwarded-for']?.split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  // ── Input Validation ──────────────────────────────────────────────────────
  const { name, email, phone, treatment, message } = req.body || {};
  const errors = [];

  if (!name || name.trim().length < 2)
    errors.push('Full name must be at least 2 characters.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.push('A valid email address is required.');
  if (!phone || phone.trim().replace(/\D/g, '').length < 7)
    errors.push('A valid phone number is required.');
  if (!treatment)
    errors.push('Please select a treatment of interest.');
  if (message && message.trim().length > 1000)
    errors.push('Message cannot exceed 1000 characters.');

  if (errors.length > 0) {
    return res.status(422).json({ success: false, message: errors.join(' ') });
  }

  // ── Database ──────────────────────────────────────────────────────────────
  try {
    await connectDB();

    const newLead = await Lead.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      treatment,
      message: message ? message.trim() : '',
    });

    // ── Emails (fire-and-forget — don't block the response) ───────────────
    sendAdminNotification(newLead).catch((err) =>
      console.error('[consultation] Admin email failed:', err.message)
    );

    if (process.env.SEND_CUSTOMER_CONFIRMATION === 'true') {
      sendCustomerConfirmation(newLead).catch((err) =>
        console.error('[consultation] Customer confirmation failed:', err.message)
      );
    }

    return res.status(201).json({
      success: true,
      message: 'Consultation request submitted successfully.',
      data: {
        id: newLead._id,
        name: newLead.name,
        treatment: newLead.treatment,
      },
    });
  } catch (error) {
    console.error('[consultation] Error:', error.message);

    // Return mongoose validation errors as user-friendly messages
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(422).json({ success: false, message: messages.join(' ') });
    }

    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
}
