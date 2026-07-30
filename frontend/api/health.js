/**
 * GET /api/health
 * Zero-dependency health check — use this to verify Vercel functions are working.
 * If this returns 200 but /api/consultation returns 404, the issue is in that function's imports.
 */
export default function handler(req, res) {
  res.status(200).json({
    status: 'OK',
    message: 'SkynClin serverless API is running',
    timestamp: new Date().toISOString(),
    env: {
      mongo: !!process.env.MONGO_URI,
      resend: !!process.env.RESEND_API_KEY,
      adminEmail: !!process.env.ADMIN_EMAIL,
      adminKey: !!process.env.ADMIN_API_KEY,
    },
  });
}
