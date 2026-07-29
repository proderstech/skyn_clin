/**
 * GET  /api/admin/leads          — List all leads (newest first)
 * PATCH /api/admin/leads         — Update a lead's status
 *
 * All routes require the `x-api-key` header to match ADMIN_API_KEY.
 * Set ADMIN_API_KEY in your Vercel environment variables.
 */

import { connectDB } from '../../lib/db.js';
import Lead from '../../lib/models/Lead.js';

const VALID_STATUSES = ['New', 'Contacted', 'Consulted', 'Converted', 'Closed'];

export default async function handler(req, res) {
  // ── API Key Auth ──────────────────────────────────────────────────────────
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized. Invalid or missing API key.' });
  }

  await connectDB();

  // ── GET: Return all leads ─────────────────────────────────────────────────
  if (req.method === 'GET') {
    const { status, treatment, limit = 100, page = 1 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (treatment) filter.treatment = treatment;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [leads, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      Lead.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      count: leads.length,
      data: leads,
    });
  }

  // ── PATCH: Update a lead's status ─────────────────────────────────────────
  if (req.method === 'PATCH') {
    const { id, status } = req.body || {};

    if (!id) {
      return res.status(422).json({ success: false, message: 'Lead ID is required.' });
    }
    if (!VALID_STATUSES.includes(status)) {
      return res.status(422).json({
        success: false,
        message: `Status must be one of: ${VALID_STATUSES.join(', ')}.`,
      });
    }

    const updated = await Lead.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    return res.status(200).json({ success: true, data: updated });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
