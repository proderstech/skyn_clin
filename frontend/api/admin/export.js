/**
 * GET /api/admin/export
 *
 * Streams all leads as a downloadable CSV file.
 * File is named: skynclin_leads_YYYY-MM-DD.csv
 *
 * Requires `x-api-key` header matching ADMIN_API_KEY.
 *
 * Usage (in browser or curl):
 *   curl -H "x-api-key: YOUR_KEY" https://your-site.vercel.app/api/admin/export -o leads.csv
 */

import { connectDB } from '../../lib/db.js';
import Lead from '../../lib/models/Lead.js';

function leadsToCSV(leads) {
  const headers = [
    'ID',
    'Name',
    'Email',
    'Phone',
    'Treatment',
    'Message',
    'Status',
    'Source',
    'Created At (IST)',
  ];

  const escape = (val) =>
    val === null || val === undefined
      ? ''
      : `"${String(val).replace(/"/g, '""')}"`;

  const rows = leads.map((lead) => [
    lead._id.toString(),
    escape(lead.name),
    lead.email,
    lead.phone,
    escape(lead.treatment),
    escape(lead.message),
    lead.status,
    lead.source,
    new Date(lead.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  ].join(','));

  return [headers.join(','), ...rows].join('\r\n');
}

export { leadsToCSV };

export default async function handler(req, res) {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  await connectDB();
  const leads = await Lead.find().sort({ createdAt: -1 });
  const csv = leadsToCSV(leads);

  const date = new Date().toISOString().split('T')[0];

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="skynclin_leads_${date}.csv"`);
  res.setHeader('Cache-Control', 'no-store');

  return res.status(200).send('\uFEFF' + csv); // BOM prefix for Excel compatibility
}
