# REVORG Enterprise - Full Stack Corporate Gifting Platform

REVORG is an end-to-end luxury corporate gifting enterprise application featuring a modern Next.js 16 public storefront, a dedicated Super Admin control portal, and a decoupled, production-grade Express.js REST API with MongoDB Atlas integration.

---

## 🏗 Project Architecture

```text
REVORG/
│
├── frontend/                     # Next.js 16 App Router (Client & Admin UI)
│   ├── src/
│   │   ├── app/                  # Public routes (/our-story, /faqs, /contact) & Admin routes (/admin/*)
│   │   ├── components/           # UI Components (Storefront & Admin Layouts)
│   │   └── services/             # API Client & Services (apiClient, authService, enquiryService)
│   ├── .env.local                # Frontend API target (http://localhost:5000/api)
│   └── package.json
│
├── backend/                      # Production-Grade Express.js REST API
│   ├── src/
│   │   ├── config/               # database.js (Mongoose), cloudinary.js, environment.js
│   │   ├── controllers/          # auth, product, category, enquiry, dashboard, upload, misc
│   │   ├── models/               # Admin, Product, Category, Enquiry, Quote, Customer, etc.
│   │   ├── routes/               # Modular Express API routes
│   │   ├── middlewares/          # auth (JWT + Cookies), error, rateLimit, validate (Zod)
│   │   ├── services/             # Cloudinary upload service, auth service
│   │   ├── validators/           # Zod schemas for input validation
│   │   ├── utils/                # ApiError, ApiResponse, asyncHandler, generateToken
│   │   ├── app.js                # Express app setup (Helmet, CORS, Rate Limit)
│   │   └── server.js             # Server bootstrap & graceful shutdown
│   ├── scripts/
│   │   └── createSuperAdmin.js   # CLI seed script for Super Admin
│   ├── .env                      # Backend local environment config
│   ├── .env.example              # Template for production deployment
│   └── package.json
│
└── README.md
```

---

## ⚡ Quick Start

### 1. Start the Backend Server

```bash
cd backend
npm install
npm run seed:admin   # Seeds the master superadmin (admin@revorg.com / admin123@REVORG)
npm run dev          # Runs on http://localhost:5000 with nodemon
```

Health check verification:
```bash
curl http://localhost:5000/api/health
```

### 2. Start the Frontend Application

```bash
cd frontend
npm install
npm run dev          # Runs on http://localhost:3000
```

---

## 🔐 Super Admin Credentials

- **Email**: `admin@revorg.com`
- **Password**: `admin123@REVORG`
- **Portal URL**: `http://localhost:3000/admin/login`

---

## 🛡 Security Implementations

- **Authentication**: JWT token signed with secure HMAC-SHA256, stored in `HttpOnly`, `SameSite` cookies with fallback Bearer token header support.
- **Passwords**: Hashed with `bcryptjs` salt rounds before persistence.
- **Headers**: Secured with `Helmet` against common web vulnerabilities.
- **Rate Limiting**: `express-rate-limit` configured on general endpoints (300 req / 15m) and brute-force protection on auth login (20 req / 15m).
- **Validation**: Strict schema validation using `Zod` before requests reach controllers.
- **Error Handling**: Centralized error middleware with standardized JSON outputs.
