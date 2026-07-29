# SkynClin — Full Stack Deployment Guide

> One Vercel deployment. Zero separate backend servers. Everything works out of the box.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [How It Works](#2-how-it-works)
3. [Project Structure](#3-project-structure)
4. [First-Time Setup — Step by Step](#4-first-time-setup--step-by-step)
   - [Step 1: MongoDB Atlas](#step-1-mongodb-atlas)
   - [Step 2: Resend Email API](#step-2-resend-email-api)
   - [Step 3: Generate Secret Keys](#step-3-generate-secret-keys)
   - [Step 4: Deploy to Vercel](#step-4-deploy-to-vercel)
   - [Step 5: Set Environment Variables in Vercel](#step-5-set-environment-variables-in-vercel)
5. [Environment Variables Reference](#5-environment-variables-reference)
6. [API Endpoints](#6-api-endpoints)
7. [Admin Features](#7-admin-features)
8. [Daily Backup System](#8-daily-backup-system)
9. [Local Development](#9-local-development)
10. [Troubleshooting](#10-troubleshooting)
11. [Security Notes](#11-security-notes)

---

## 1. Architecture Overview

```
 Vercel (Single Deployment)
 ├── React Frontend (Vite build)
 │   ├── Home, About, Services, Treatment pages
 │   └── Consultation Form → calls /api/consultation
 └── Serverless Functions (/api/*)
     ├── consultation.js     (public)
     └── admin/
         ├── leads.js        (protected)
         ├── stats.js        (protected)
         ├── export.js       (protected)
         └── backup.js       (cron + protected)

External Services:
 ├── MongoDB Atlas     (database — always free tier)
 ├── Resend API        (emails — 3000/month free)
 └── Vercel Cron       (daily backup trigger — built in)
```

**Key point:** There is only **one deployment** on Vercel. The React frontend and the API
are served from the same project. Vercel automatically routes:
- `https://your-site.vercel.app/` → React app (built by Vite)
- `https://your-site.vercel.app/api/*` → Node.js serverless functions

---

## 2. How It Works

### Consultation Form Flow

```
User fills form and clicks submit
        |
POST /api/consultation (Vercel Serverless Function)
        |
1. Rate limit check (5 submissions per IP per 10 minutes)
        |
2. Input validation (name, email, phone, treatment)
        |
3. Save lead to MongoDB Atlas
        |
4. Send HTML notification email to admin (via Resend)
        |
5. (Optional) Send confirmation email to customer
        |
Return success response to form
        |
Form shows "Thank you" message
```

### Daily Backup Flow

```
Every day at midnight UTC (5:30 AM IST):
        |
Vercel triggers GET /api/admin/backup (Cron Job)
        |
Fetch all leads from MongoDB Atlas
        |
Convert to CSV format
        |
Email CSV as attachment to ADMIN_EMAIL via Resend
```

---

## 3. Project Structure

```
frontend/                           <- Root of the Vercel deployment
|
├── api/                            <- Vercel Serverless Functions
|   ├── consultation.js             <- POST: form submission handler
|   └── admin/
|       ├── leads.js                <- GET: list leads | PATCH: update status
|       ├── stats.js                <- GET: aggregated statistics
|       ├── export.js               <- GET: download all leads as CSV
|       └── backup.js               <- Vercel Cron Job (daily backup)
|
├── lib/                            <- Shared utilities for serverless functions
|   ├── db.js                       <- MongoDB connection with serverless caching
|   ├── email.js                    <- Resend email service (3 email types)
|   └── models/
|       └── Lead.js                 <- Mongoose schema for consultation leads
|
├── src/                            <- React application source (unchanged)
|   ├── components/
|   |   ├── ConsultationForm.jsx    <- Calls /api/consultation
|   |   ├── Header.jsx
|   |   ├── Footer.jsx
|   |   └── WhatsAppButton.jsx
|   └── pages/
|       ├── HomePage.jsx
|       ├── ConsultationPage.jsx
|       ├── AboutPage.jsx
|       ├── ServicesPage.jsx
|       └── TreatmentDetailPage.jsx
|
├── vercel.json                     <- Vercel config (cron schedule)
├── .env.example                    <- Template for all required env variables
├── package.json                    <- Dependencies: react + mongoose + resend
└── vite.config.js                  <- Vite config with local dev proxy
```

---

## 4. First-Time Setup — Step by Step

### Step 1: MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and sign up free
2. Create a **free M0 cluster** (512 MB, no credit card)
3. **Create a database user:**
   - Cluster → Database Access → Add New Database User
   - Username: `skynclin` (or anything)
   - Password: generate a strong password, save it somewhere
   - Role: Atlas admin
4. **Allow all IPs** (required for Vercel serverless — Vercel IPs are not static):
   - Cluster → Network Access → Add IP Address → Allow Access from Anywhere (`0.0.0.0/0`)
5. **Get your connection string:**
   - Cluster → Connect → Drivers → Node.js → Version 5.5+
   - Copy the URI: `mongodb+srv://skynclin:<password>@cluster0.xxxxx.mongodb.net/`
   - Replace `<password>` with your actual password
   - Append the database name: `/skynclin` before the `?`
   - Final: `mongodb+srv://skynclin:YOUR_PASS@cluster0.xxxxx.mongodb.net/skynclin?retryWrites=true&w=majority`
6. This is your `MONGO_URI`

> The `leads` collection is created automatically on the first form submission.

---

### Step 2: Resend Email API

1. Go to [resend.com](https://resend.com) and sign up free (3,000 emails/month)
2. **API Keys** tab → **Create API Key**
   - Name: `SkynClin Production`
   - Permission: Sending access
3. Copy the key (starts with `re_`) — this is your `RESEND_API_KEY`
4. **FROM email address:**
   - **Without domain verification:** Use `onboarding@resend.dev` as FROM.
     You can only send TO your own verified email on this plan.
     Good enough for testing.
   - **With domain verification (recommended for live clinic):**
     - Resend Dashboard → Domains → Add Domain (e.g., skynclin.com)
     - Add the DNS records shown (usually takes 5 min)
     - After verification, use `noreply@skynclin.com` as FROM
     - You can then send to any email address

---

### Step 3: Generate Secret Keys

Go to [generate-secret.vercel.app/32](https://generate-secret.vercel.app/32) and generate two separate secrets:

- **`ADMIN_API_KEY`** — protects `/api/admin/*` endpoints
- **`CRON_SECRET`** — protects the backup cron endpoint

Save both somewhere safe (like a password manager).

---

### Step 4: Deploy to Vercel

**Recommended: Via GitHub**

1. Push your project to GitHub:
   ```bash
   cd skynclin
   git add .
   git commit -m "Add serverless API and deploy config"
   git push
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. **Configure the project:**
   - Framework Preset: **Vite** (auto-detected)
   - **Root Directory: `frontend`** ← CHANGE THIS (click Edit next to Root Directory)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `dist` (auto-detected)
5. Click **Deploy**

> First deploy may fail if env vars aren't set yet — that's OK. Add them in the next step and redeploy.

---

### Step 5: Set Environment Variables in Vercel

1. Vercel Dashboard → Your Project → **Settings** → **Environment Variables**
2. Add each variable (select **Production + Preview + Development** for all):

| Variable | Example Value | Required |
|---|---|---|
| `MONGO_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/skynclin` | Yes |
| `RESEND_API_KEY` | `re_AbCdEfGh12345678` | Yes |
| `FROM_EMAIL` | `SkynClin <noreply@skynclin.com>` | Yes |
| `ADMIN_EMAIL` | `youremail@gmail.com` | Yes |
| `ADMIN_API_KEY` | `abc123def456...` (32 chars) | Yes |
| `CRON_SECRET` | `xyz789uvw012...` (32 chars) | Yes |
| `SEND_CUSTOMER_CONFIRMATION` | `true` | Optional |
| `CLINIC_PHONE` | `+91 98765 43210` | Optional |
| `CLINIC_ADDRESS` | `123 Street, Mumbai, India` | Optional |
| `FRONTEND_URL` | `https://skynclin.vercel.app` | Optional |

3. After adding all variables: **Deployments** → **Redeploy** on the latest deployment
4. Wait ~1 minute for the build to finish
5. Visit your site and test the form!

---

## 5. Environment Variables Reference

| Variable | Required | Default | Description |
|---|---|---|---|
| `MONGO_URI` | Yes | — | MongoDB Atlas connection string |
| `RESEND_API_KEY` | Yes | — | Resend API key for all emails |
| `ADMIN_EMAIL` | Yes | — | Receives notifications and daily backups |
| `FROM_EMAIL` | Recommended | `onboarding@resend.dev` | Sender address |
| `ADMIN_API_KEY` | Yes | — | Protects all /api/admin/* endpoints |
| `CRON_SECRET` | Yes | — | Authorises the backup cron endpoint |
| `SEND_CUSTOMER_CONFIRMATION` | No | `false` | Send confirmation email to customer |
| `CLINIC_PHONE` | No | `Contact us via website` | Shown in customer confirmation emails |
| `CLINIC_ADDRESS` | No | `SkynClin Aesthetics Clinic` | Shown in customer confirmation emails |
| `FRONTEND_URL` | No | `*` (any origin) | Restricts CORS to your Vercel domain |

---

## 6. API Endpoints

### Public

#### `POST /api/consultation`
Handles the consultation form submission.

**Request Body:**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "+91 98765 43210",
  "treatment": "Dermal Fillers",
  "message": "Interested in lip enhancement."
}
```

**Responses:**
- `201` — Success
- `422` — Validation error (field-level message returned)
- `429` — Rate limited (too many submissions from this IP)
- `500` — Server error

---

### Admin (require header: `x-api-key: YOUR_ADMIN_API_KEY`)

#### `GET /api/admin/leads`
Returns all leads. Supports filtering and pagination.

Query params: `status`, `treatment`, `limit` (default 100), `page` (default 1)

```bash
curl -H "x-api-key: KEY" "https://your-site.vercel.app/api/admin/leads"
curl -H "x-api-key: KEY" "https://your-site.vercel.app/api/admin/leads?status=New&limit=20"
```

#### `PATCH /api/admin/leads`
Updates a lead's status.

Valid values: `New`, `Contacted`, `Consulted`, `Converted`, `Closed`

```bash
curl -X PATCH \
  -H "x-api-key: KEY" \
  -H "Content-Type: application/json" \
  -d '{"id": "LEAD_ID", "status": "Contacted"}' \
  "https://your-site.vercel.app/api/admin/leads"
```

#### `GET /api/admin/stats`
Returns aggregated statistics: total leads, weekly counts, by status, by treatment, recent 5.

```bash
curl -H "x-api-key: KEY" "https://your-site.vercel.app/api/admin/stats"
```

#### `GET /api/admin/export`
Downloads all leads as a CSV file (Excel-compatible with BOM).

```bash
curl -H "x-api-key: KEY" \
  "https://your-site.vercel.app/api/admin/export" \
  -o "leads_$(date +%F).csv"
```

#### `GET /api/admin/backup`
Manually triggers the daily backup (sends CSV email to admin).

```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" \
  "https://your-site.vercel.app/api/admin/backup"
```

---

## 7. Admin Features

### View All Leads
```bash
# All leads (newest first, up to 100)
curl -H "x-api-key: KEY" "https://your-site.vercel.app/api/admin/leads"

# Only new uncontacted leads
curl -H "x-api-key: KEY" "https://your-site.vercel.app/api/admin/leads?status=New"
```

### Mark a Lead as Contacted
When you call or email a patient, update their status:
```bash
curl -X PATCH \
  -H "x-api-key: KEY" \
  -H "Content-Type: application/json" \
  -d '{"id": "PASTE_LEAD_ID_HERE", "status": "Contacted"}' \
  "https://your-site.vercel.app/api/admin/leads"
```

### Download Full Lead Report
```bash
curl -H "x-api-key: KEY" \
  "https://your-site.vercel.app/api/admin/export" \
  -o leads.csv
```
Open `leads.csv` in Excel — it includes all columns with proper encoding.

### View Quick Stats
```bash
curl -H "x-api-key: KEY" "https://your-site.vercel.app/api/admin/stats"
```

---

## 8. Daily Backup System

Every day at **midnight UTC** (5:30 AM IST), Vercel automatically calls `/api/admin/backup`.

**What happens:**
1. All leads fetched from MongoDB Atlas
2. Converted to CSV (includes all fields)
3. Emailed as attachment to `ADMIN_EMAIL` via Resend

**Email subject format:** `📊 SkynClin Daily Backup — 2024-08-14 (42 leads)`

### Change Backup Schedule

Edit `vercel.json`:
```json
{
  "crons": [
    {
      "path": "/api/admin/backup",
      "schedule": "0 18 * * *"
    }
  ]
}
```

Common cron expressions:
| Expression | Meaning |
|---|---|
| `0 0 * * *` | Daily at midnight UTC |
| `0 18 * * *` | Daily at 6 PM UTC (11:30 PM IST) |
| `0 0 * * 1` | Every Monday midnight UTC |

> Vercel Hobby plan: cron jobs supported, minimum daily interval.

### Check Cron Status
Vercel Dashboard → Your Project → **Cron Jobs** tab

---

## 9. Local Development

The Vite dev proxy forwards `/api` requests to your local Express backend (port 5000):

```bash
# Terminal 1: Start the original Express backend
cd backend
node server.js     # runs on port 5000

# Terminal 2: Start Vite frontend
cd frontend
npm run dev        # runs on port 5173, /api proxied to :5000
```

**Flow:** Browser → `localhost:5173/api/consultation` → Vite proxy → `localhost:5000/api/consultation`

This means local dev uses the Express backend unchanged.

### Testing Serverless Functions Locally
```bash
npm install -g vercel
cd frontend
vercel dev
```
Copy `.env.example` to `.env.local` and fill in real values first.

---

## 10. Troubleshooting

### No email received after form submission

1. **Check function logs:** Vercel Dashboard → Project → **Functions** tab → click `consultation` → View Logs
2. **Resend free plan restriction:** Without domain verification, you can only send TO your own Resend account email. Verify your domain or use your Resend account email as `ADMIN_EMAIL`.
3. **Check spam folder**
4. Verify `RESEND_API_KEY` is set in Vercel env vars (Settings → Environment Variables)

### Form shows "Server error. Please try again later."

1. Check Vercel function logs (Functions tab)
2. Verify `MONGO_URI` is correct — copy it fresh from Atlas
3. MongoDB Atlas: Ensure Network Access allows `0.0.0.0/0`
4. MongoDB Atlas: Ensure the database user has Atlas Admin role

### Admin API returns 401

- Send the `x-api-key` header with the exact value of `ADMIN_API_KEY`
- Check there are no extra spaces in the Vercel env var value

### Cron backup not running

1. Check `vercel.json` is in the `frontend/` folder (root directory of your Vercel project)
2. Verify `CRON_SECRET` is set in Vercel
3. Check **Cron Jobs** tab in Vercel dashboard for error messages
4. Manually test: `curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://your-site.vercel.app/api/admin/backup`

### Build fails on Vercel

- Confirm **Root Directory is set to `frontend`** in Vercel project settings
- Run `npm install` in `frontend/` locally and commit `package-lock.json`
- Verify `mongoose` and `resend` are in `dependencies` (not `devDependencies`) in `package.json`

---

## 11. Security Notes

| Concern | Protection |
|---|---|
| Admin data exposure | All `/api/admin/*` routes require `x-api-key` header |
| Form spam | Rate limit: 5 requests per IP per 10 minutes |
| Cron endpoint abuse | Bearer token (`CRON_SECRET`) required |
| NoSQL injection | Mongoose validates and sanitises all inputs |
| Secret key leaks | All secrets in Vercel env vars, never in code |
| CORS | Configurable via `FRONTEND_URL` env var |
| Data over-exposure | Form response only returns `id`, `name`, `treatment` |

**Important:** Never commit your actual `.env` or `.env.local` file to git.
Your `.gitignore` already excludes `.env` and `.env.local`.
Only `.env.example` (with placeholder values) should be in git.

---

## Quick Reference

```bash
# View all leads
curl -H "x-api-key: KEY" https://your-site.vercel.app/api/admin/leads

# Download CSV
curl -H "x-api-key: KEY" https://your-site.vercel.app/api/admin/export -o leads.csv

# Update lead status
curl -X PATCH \
  -H "x-api-key: KEY" \
  -H "Content-Type: application/json" \
  -d '{"id":"LEAD_ID","status":"Contacted"}' \
  https://your-site.vercel.app/api/admin/leads

# View stats
curl -H "x-api-key: KEY" https://your-site.vercel.app/api/admin/stats

# Trigger manual backup
curl -H "Authorization: Bearer CRON_SECRET" \
  https://your-site.vercel.app/api/admin/backup
```

---

*SkynClin Aesthetics — Lead Management and Serverless API Documentation*
