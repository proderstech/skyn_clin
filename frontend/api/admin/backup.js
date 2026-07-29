/**
 * GET /api/admin/backup
 *
 * Vercel Cron Job endpoint — runs daily at midnight UTC.
 * Configured in vercel.json.
 *
 * What it does:
 *  1. Fetches all leads from MongoDB Atlas
 *  2. Converts them to CSV
 *  3. Sends the CSV as an email attachment to ADMIN_EMAIL via Resend
 *
 * Security:
 *  Vercel automatically sets the `Authorization: Bearer <CRON_SECRET>` header
 *  when invoking cron jobs. We verify this to reject unauthorized manual calls.
 *  Set CRON_SECRET in your Vercel environment variables.
 *
 * Manual trigger (for testing):
 *  curl -H "Authorization: Bearer YOUR_CRON_SECRET" \
 *       https://your-site.vercel.app/api/admin/backup
 */

import { connectDB } from '../../lib/db.js';
import Lead from '../../lib/models/Lead.js';
import { sendBackupEmail } from '../../lib/email.js';
import { leadsToCSV } from './export.js';

export default async function handler(req, res) {
  // ── Auth: Only allow Vercel Cron or manual calls with CRON_SECRET ─────────
  const authHeader = req.headers['authorization'];
  const expectedAuth = `Bearer ${process.env.CRON_SECRET}`;

  if (!process.env.CRON_SECRET || authHeader !== expectedAuth) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    await connectDB();
    const leads = await Lead.find().sort({ createdAt: -1 });
    const csv = leadsToCSV(leads);
    const date = new Date().toISOString().split('T')[0];

    await sendBackupEmail(csv, date, leads.length);

    console.log(`[backup] Daily backup sent — ${leads.length} leads, date: ${date}`);

    return res.status(200).json({
      success: true,
      message: `Daily backup sent successfully.`,
      date,
      count: leads.length,
    });
  } catch (error) {
    console.error('[backup] Backup failed:', error.message);
    return res.status(500).json({
      success: false,
      message: `Backup failed: ${error.message}`,
    });
  }
}
