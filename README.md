# 🌿 SkynClin — Premium Aesthetics Clinic Platform

> A full-stack web platform for a high-end aesthetics clinic, built with React (frontend) and Node.js/Express (backend). It captures patient consultation leads, stores them in MongoDB, sends email alerts to the admin, and provides a luxurious user experience with WhatsApp integration.

---

## 📁 Full Project Structure

```text
skynclin/
│
├── backend/                        # Node.js + Express REST API
│   ├── server.js                   # Main entry point — starts the server
│   ├── .env                        # Secret environment variables (NOT committed to Git)
│   ├── .env.example                # Template showing which env vars are needed
│   ├── package.json                # Backend dependencies list
│   ├── logs/                       # Auto-generated log files (created at runtime)
│   │   ├── customer-entries.log    # Records every new consultation request
│   │   └── error.log               # Records all server errors
│   └── src/
│       ├── config/
│       │   └── db.js               # MongoDB connection logic
│       ├── controllers/
│       │   └── consultation.controller.js  # Business logic for consultation API
│       ├── models/
│       │   └── Lead.js             # MongoDB schema for a consultation lead
│       ├── routes/
│       │   └── consultation.routes.js      # URL route definitions for the API
│       └── utils/
│           ├── emailService.js     # Nodemailer setup to send admin notifications
│           └── logger.js           # Winston logger (console + file logging)
│
└── frontend/                       # React + Vite Single Page Application
    ├── index.html                  # HTML shell
    ├── package.json                # Frontend dependencies list
    └── src/
        ├── main.jsx                # React entry point (renders <App />)
        ├── App.jsx                 # Root component — sets up all page routes
        ├── index.css               # Global luxury design system (CSS variables, fonts, animations)
        ├── assets/                 # Images, icons
        ├── components/             # Reusable UI pieces used across pages
        │   ├── Header.jsx          # Top navigation bar with links
        │   ├── Footer.jsx          # Bottom section with links & contact info
        │   ├── ConsultationForm.jsx # Multi-field form to submit a consultation
        │   └── WhatsAppButton.jsx  # Floating WhatsApp chat button
        └── pages/                  # Full-page views (one per route)
            ├── HomePage.jsx        # Landing page — hero, services preview, CTA
            ├── ServicesPage.jsx    # Full list of all clinic treatments/services
            ├── AboutPage.jsx       # Clinic story, team, values
            ├── ConsultationPage.jsx # Full consultation booking page
            └── TreatmentDetailPage.jsx # Dynamic detail page for a specific treatment
```

---

## ✨ Features We Built

| Feature | Where it lives | What it does |
|---|---|---|
| **Luxury UI Design** | `index.css` | Gold + Charcoal color palette, Google Fonts, smooth animations |
| **Multi-page Routing** | `App.jsx` | React Router handles 5 different pages without full page reload |
| **Hero / Landing Page** | `HomePage.jsx` | Beautiful first impression with CTAs |
| **Services Catalogue** | `ServicesPage.jsx` | Lists all available treatments |
| **Treatment Detail Page** | `TreatmentDetailPage.jsx` | Dynamic route `/treatments/:id` — shows details for any treatment |
| **About Page** | `AboutPage.jsx` | Clinic story, team, and values |
| **Consultation Form** | `ConsultationForm.jsx` | Collects Name, Email, Phone, Treatment interest, Message |
| **Lead Saved to DB** | `Lead.js` + `consultation.controller.js` | Every form submission is stored in MongoDB |
| **Admin Email Alert** | `emailService.js` | Admin receives an email for every new consultation request |
| **WhatsApp Button** | `WhatsAppButton.jsx` | Floating button so visitors can instantly chat on WhatsApp |
| **Security Headers** | `server.js` (Helmet) | Protects against common web vulnerabilities |
| **CORS Protection** | `server.js` | Only allows requests from the frontend URL |
| **Request Logging** | `logger.js` + Morgan | Every HTTP request and customer entry is logged to a file |
| **Health Check API** | `server.js` | `GET /health` endpoint to confirm the server is running |

---

## 🗂️ Pages Explained

### 🏠 HomePage (`/`)
The landing page. Contains:
- A **hero section** with a headline and "Book Consultation" call-to-action button
- A **services preview** — teaser cards linking to the Services page
- Designed to wow first-time visitors

### 💆 ServicesPage (`/services`)
Displays all clinic treatments in a grid or list layout. Each card links to its own detail page.

### 📖 AboutPage (`/about`)
Tells the clinic's story — its mission, team, and values. Builds trust with potential patients.

### 📋 ConsultationPage (`/consultation`)
Contains the `<ConsultationForm />` component. When submitted, it:
1. Sends a `POST` request to the backend API
2. The backend saves the lead to MongoDB
3. The backend emails the admin
4. The user sees a success message

### 🔬 TreatmentDetailPage (`/treatments/:id`)
A **dynamic page** — the `:id` in the URL tells React which treatment to show. For example, `/treatments/botox` shows Botox details. Data is looked up from a local data array or fetched by ID.

---

## 🧩 Components Explained

### `Header.jsx`
- The navigation bar shown on **every page**
- Contains the SkynClin logo and links: Home, Services, About, Consultation
- Responsive — collapses into a mobile menu on small screens

### `Footer.jsx`
- Shown on the bottom of **every page**
- Contains: social links, quick navigation, contact information, copyright

### `ConsultationForm.jsx`
- A styled form with these fields:
  - **Name** (required)
  - **Email** (required, validated)
  - **Phone** (required)
  - **Treatment of Interest** (dropdown)
  - **Message** (optional)
- On submit: calls `POST /api/consultation` and shows success/error feedback

### `WhatsAppButton.jsx`
- A floating green button fixed to the bottom-right corner of every page
- Clicking it opens WhatsApp with the clinic's number pre-loaded

---

## 🔌 Backend API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server health check — returns `{ status: "OK" }` |
| `POST` | `/api/consultation` | Submit a new consultation lead |
| `GET` | `/api/consultation` | Retrieve all leads (for debugging/admin use) |

### POST `/api/consultation` — Request Body
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "9876543210",
  "treatment": "Botox",
  "message": "I'd like to know more about pricing."
}
```

### POST `/api/consultation` — Success Response
```json
{
  "success": true,
  "message": "Consultation request submitted successfully.",
  "data": { ...saved lead object... }
}
```

---

## 🗄️ Database Model — `Lead`

Stored in MongoDB via Mongoose. Each document represents one consultation request.

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | String | ✅ Yes | Patient's full name |
| `email` | String | ✅ Yes | Validated email format |
| `phone` | String | ✅ Yes | Contact number |
| `treatment` | String | ✅ Yes | Which treatment they're interested in |
| `message` | String | ❌ No | Optional extra message |
| `status` | String | — | Default: `"New"`. Can be: New, Contacted, Consulted, Converted, Closed |
| `source` | String | — | Default: `"Website Form"` |
| `createdAt` | Date | — | Auto-set by Mongoose timestamps |
| `updatedAt` | Date | — | Auto-set by Mongoose timestamps |

---

## 📧 Email Notifications (Nodemailer)

When a new consultation is submitted:
1. The lead is **saved to MongoDB first**
2. `sendConsultationNotification()` is called **asynchronously** (so it doesn't slow down the response)
3. An email is sent to `ADMIN_EMAIL` with the patient's full details
4. Uses Gmail (or any SMTP service) configured via environment variables

---

## 📝 Logging System (Winston)

We use **Winston** for structured logging. All logs are time-stamped.

| Log File | What it records |
|---|---|
| `logs/customer-entries.log` | Every new lead submitted (name, email, phone, treatment) |
| `logs/error.log` | All server errors (DB failures, email errors, etc.) |
| Console | In development mode, all logs also print to the terminal with colors |

Log format example:
```
2026-07-03 12:30:00 [INFO]: New Consultation Request Created - Name: Jane Doe, Email: jane@example.com
2026-07-03 12:30:01 [INFO]: Notification email sent successfully: <abc123@mail.gmail.com>
```

**Morgan** (HTTP request logger) is also added — it logs every incoming HTTP request through Winston.

---

## 🛡️ Security

| Feature | Library | What it does |
|---|---|---|
| **Security Headers** | `helmet` | Sets HTTP headers to protect against XSS, clickjacking, etc. |
| **CORS** | `cors` | Only allows requests from `http://localhost:5173` (frontend) |
| **JSON Validation** | Express middleware | Returns a `400` error if malformed JSON is sent |

---

## ⚙️ Environment Variables (`.env`)

Create a `.env` file inside the `backend/` folder. Copy from `.env.example`:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/skynclin

# Email (Gmail example)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
ADMIN_EMAIL=admin@skynclin.com
```

> ⚠️ **Never commit `.env` to Git.** It is already listed in `.gitignore`.

---

## 🚀 Getting Started (Local Setup)

### Prerequisites
- **Node.js** v18 or higher → [Download](https://nodejs.org)
- **MongoDB** running locally or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud URI

---

### Step 1 — Clone the Repository
```bash
git clone <your-repo-url>
cd skynclin
```

### Step 2 — Setup the Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and email credentials
node server.js
```
Backend runs at: **http://localhost:5000**

### Step 3 — Setup the Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: **http://localhost:5173**

### Step 4 — Test the API (optional)
```bash
# Health check
curl http://localhost:5000/health

# Submit a test lead
curl -X POST http://localhost:5000/api/consultation \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","phone":"1234567890","treatment":"Botox"}'
```

---

## 🧱 Tech Stack Summary

| Layer | Technology | Purpose |
|---|---|---|
| Frontend UI | React + Vite | Fast SPA with component-based UI |
| Routing | React Router DOM | Client-side navigation between pages |
| Animations | Framer Motion | Page transitions and smooth UI animations |
| Styling | Vanilla CSS | Custom luxury design system |
| Backend | Node.js + Express | REST API server |
| Database | MongoDB + Mongoose | Stores all consultation leads |
| Email | Nodemailer | Sends admin notifications |
| Logging | Winston + Morgan | File and console logging |
| Security | Helmet + CORS | HTTP security headers and origin control |

---

## 📌 Naming Conventions (for developers)

| Type | Convention | Example |
|---|---|---|
| Controllers | `name.controller.js` | `consultation.controller.js` |
| Routes | `name.routes.js` | `consultation.routes.js` |
| Models | `Name.js` (PascalCase) | `Lead.js` |
| React Pages | `NamePage.jsx` | `HomePage.jsx` |
| React Components | `Name.jsx` | `ConsultationForm.jsx` |
| Log prefix | `[MODULE_NAME]` | `[CONSULTATION]` |

---

## 📞 Contact / Credits

Built for **SkynClin** — Premium Aesthetics Clinic.
For internal use. All patient data is stored securely in MongoDB.
