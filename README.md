# SkynClin - Premium Aesthetics Clinic Website

SkynClin is a high-end web platform designed for aesthetics clinics. It focuses on premium user experience, seamless consultation leads, and WhatsApp integration.

## Project Structure

```text
skynclin/
├── backend/                # Node.js + Express API
│   ├── src/
│   │   ├── controllers/    # Business logic (Leads, Emails)
│   │   ├── models/         # Database schemas (Mongoose)
│   │   ├── routes/         # API endpoints
│   │   └── server.js       # Entry point
│   └── .env                # Environment variables
└── frontend/               # React (Vite) Application
    ├── src/
    │   ├── components/     # UI Components (Hero, Forms, etc.)
    │   ├── pages/          # Main sections
    │   └── assets/         # Images and Fonts
    └── index.css           # Luxury design system
```

## Features

- **Luxury UI/UX:** Clean, elegant design with Gold and Charcoal accents.
- **Consultation Engine:** Professional multi-step forms that capture leads and notify the clinic via email.
- **WhatsApp Integration:** Instant chat widget for quick patient inquiries.
- **Responsive Design:** Optimized for high-end mobile devices and desktops.
- **Lead Management:** Leads are automatically stored in MongoDB for follow-up.

## Tech Stack

- **Frontend:** React, Vite, Framer Motion (animations), CSS3 (Vanilla).
- **Backend:** Node.js, Express, Nodemailer.
- **Database:** MongoDB.
- **Security:** Helmet, CORS, Rate Limiting (planned).

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB

### Installation

1. **Clone the repo**
2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm start
   ```
3. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Naming Conventions & Logging

- **Controllers:** `name.controller.js`
- **Routes:** `name.routes.js`
- **Models:** `Name.js` (PascalCase)
- **Logging:** Standardized logs prefixed with `[MODULE_NAME]` for easy debugging in production.
