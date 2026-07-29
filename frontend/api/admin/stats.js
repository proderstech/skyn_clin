/**
 * GET /api/admin/stats
 *
 * Returns aggregated statistics about leads:
 *  - Total leads count
 *  - Breakdown by status
 *  - Breakdown by treatment
 *  - 5 most recent submissions
 *  - Leads this week vs last week
 *
 * Requires `x-api-key` header matching ADMIN_API_KEY.
 */

import { connectDB } from '../../lib/db.js';
import Lead from '../../lib/models/Lead.js';

export default async function handler(req, res) {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  await connectDB();

  const now = new Date();
  const startOfThisWeek = new Date(now);
  startOfThisWeek.setDate(now.getDate() - now.getDay());
  startOfThisWeek.setHours(0, 0, 0, 0);

  const startOfLastWeek = new Date(startOfThisWeek);
  startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);

  const [
    total,
    byStatus,
    byTreatment,
    recent,
    thisWeek,
    lastWeek,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Lead.aggregate([{ $group: { _id: '$treatment', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Lead.find().sort({ createdAt: -1 }).limit(5).select('name treatment status createdAt'),
    Lead.countDocuments({ createdAt: { $gte: startOfThisWeek } }),
    Lead.countDocuments({ createdAt: { $gte: startOfLastWeek, $lt: startOfThisWeek } }),
  ]);

  return res.status(200).json({
    success: true,
    data: {
      total,
      thisWeek,
      lastWeek,
      weeklyGrowth: lastWeek === 0 ? null : (((thisWeek - lastWeek) / lastWeek) * 100).toFixed(1),
      byStatus,
      byTreatment,
      recent,
    },
  });
}
