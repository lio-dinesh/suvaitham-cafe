# L'AURA — Artisanal Cafe & Specialty Coffee Roastery
> A full-stack, production-grade web application and brand presence engineered for a modern luxury cafe and micro-lot roastery.

---

## 📋 Executive Overview

**L'AURA** is designed as an architectural, sensory digital sanctuary representing an elite specialty cafe brand. Rather than a generic MVP or transactional food delivery clone, this project showcases slow gastronomy storytelling, micro-lot coffee curation, daily scratch patisserie, and high-touch concierge inquiry systems.

### Key Highlights:
- **Brand Presentation**: High-taste typography (*Playfair Display*, *Outfit*, *Plus Jakarta Sans*), rich dark surfaces, ambient lighting, and frosted glassmorphism.
- **Interactive Full Menu**: Category filtering, real-time search, dietary indicators (Vegan, Gluten-Free, Organic), prep times, and featured badges.
- **Signature Collection**: Spotlight on top single-origin reserves and culinary creations with direct visual hierarchy.
- **Service Repertoire**: Specialty roastery cuppings, scratch bakery, private venue bookings, co-working sanctuary with fiber WiFi, and bespoke event catering.
- **Interactive Visual Gallery**: Categorized masonry layout with full keyboard-accessible interactive Lightbox.
- **Guest Testimonials**: Verified customer reviews with 5-star ratings, author roles, and social proof.
- **Concierge & Table Booking**: Multi-type inquiry form with live input validation, state transitions (idle, loading, success, error), and direct WhatsApp integration.

---

## 🏛️ Architecture & Evolutionary Strategy

The project implements a **3-Stage Evolutionary Architecture** ensuring that the frontend is completely decoupled from database availability:

```
┌─────────────────────────────────────────────────────────────┐
│                    STAGE 1: MOCK-FIRST (CLIENT)             │
│  React + Vite  ──>  apiService (Local Memory)              │
├─────────────────────────────────────────────────────────────┤
│                    STAGE 2: EXPRESS IN-MEMORY API           │
│  React + Vite  ──>  apiService (HTTP) ──> Express In-Memory │
├─────────────────────────────────────────────────────────────┤
│                    STAGE 3: FULL PERSISTENCE (MONGODB)      │
│  React + Vite  ──>  apiService (HTTP) ──> Express + Mongoose│
└─────────────────────────────────────────────────────────────┘
```

> **Resilience Guarantee**: If the Express backend or MongoDB is offline, the frontend API service seamlessly falls back to client mock data without throwing breaking errors.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom cafe color palettes, glassmorphism utilities, and extended typography
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Google Fonts (*Playfair Display*, *Outfit*, *Plus Jakarta Sans*)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Framework**: [Express.js](https://expressjs.com/)
- **Logging & Security**: `morgan`, `cors`, custom input validation
- **Database (Optional / Deferred)**: [Mongoose](https://mongoosejs.com/) for MongoDB integration with graceful in-memory fallback

---

## 📁 Repository Structure

```text
project-root/
│
├── frontend/                     # React + Vite + TypeScript Frontend
│   ├── public/                   # Static assets & icons
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/           # Navbar, Footer, WhatsAppButton, ScrollToTop
│   │   │   └── ui/               # Button, Badge, SectionHeading, Lightbox, Skeleton
│   │   ├── data/                 # siteConfig, menuData, servicesData, galleryData, testimonialsData
│   │   ├── sections/             # Hero, About, FeaturedMenu, Menu, Services, Gallery, Testimonials, Contact
│   │   ├── services/             # api.ts (Resilient API abstraction layer)
│   │   ├── styles/               # index.css (Tailwind & design tokens)
│   │   ├── types/                # index.ts (TypeScript interface definitions)
│   │   ├── utils/                # cn.ts, formatters.ts
│   │   ├── App.tsx               # Master App container
│   │   └── main.tsx              # React DOM bootstrap
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                      # Node.js + Express.js API
│   ├── src/
│   │   ├── config/               # database.js, env.js
│   │   ├── controllers/          # menu, service, gallery, testimonial, contact, health
│   │   ├── data/                 # mockDb.js (Fallback seed dataset)
│   │   ├── middleware/           # errorHandler.js, notFound.js, validateContact.js
│   │   ├── models/               # MenuItem.js, Service.js, GalleryItem.js, Testimonial.js, Contact.js
│   │   ├── routes/               # Express route definitions
│   │   ├── app.js                # Express app configuration & middleware
│   │   └── server.js             # HTTP server & database listener
│   └── package.json
│
├── .agents/                      # Antigravity Workspace Agent Skills
│   └── skills/
│       ├── ui-ux-pro-max/
│       ├── frontend-design/
│       ├── antigravity-design-expert/
│       ├── design-taste-frontend/
│       └── stitch-skills/
│
├── .env.example                  # Environment configuration template
├── .gitignore
├── AGENTS.md                     # Workspace design rules
├── GEMINI.md
├── package.json                  # Root monorepo scripts
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9.0.0 or higher)

### 1. Installation
Install all dependencies across root, frontend, and backend with a single command:
```bash
npm run install:all
```
*(Or install individually: `npm install`, `cd frontend && npm install`, `cd backend && npm install`)*

---

### 2. Running Locally

#### Run Both Frontend and Backend Concurrently (Recommended):
```bash
npm run dev
```

#### Run Frontend Only:
```bash
npm run dev:frontend
```
- Local URL: **http://localhost:5173**

#### Run Backend API Only:
```bash
npm run dev:backend
```
- API URL: **http://localhost:5000**
- Health Endpoint: **http://localhost:5000/api/health**

---

## 📡 REST API Documentation

| Method | Endpoint | Query Parameters | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | — | Health check & database connection status |
| `GET` | `/api/menu` | `?category=Coffee&search=Geisha` | Retrieve menu items with optional category/search filters |
| `GET` | `/api/menu/featured` | — | Retrieve curated signature / featured items |
| `GET` | `/api/menu/:id` | — | Retrieve single menu item details |
| `GET` | `/api/services` | — | Retrieve cafe specialties & event services |
| `GET` | `/api/gallery` | `?category=Ambiance` | Retrieve atmosphere photo gallery |
| `GET` | `/api/testimonials`| — | Retrieve customer reviews and ratings |
| `POST`| `/api/contact` | Body: `{ name, email, phone, inquiryType, subject, message }` | Submit table reservation or catering inquiry |
| `GET` | `/api/contact` | — | Retrieve inquiries (admin/backend inspection) |

### Sample JSON Response:
```json
{
  "success": true,
  "data": [
    {
      "id": "c1",
      "name": "Ethiopian Yirgacheffe Pour-Over",
      "description": "Single-origin micro-lot featuring delicate floral jasmine notes.",
      "price": 7.5,
      "category": "Coffee",
      "featured": true,
      "dietary": ["Organic", "Chef Special"],
      "prepTime": "4-5 mins"
    }
  ],
  "source": "in-memory-fallback"
}
```

---

## 🍃 MongoDB Integration (Optional / Deferred)

MongoDB is **completely optional** for running and evaluating the application.

To enable MongoDB persistence:
1. Ensure MongoDB is running locally (`mongodb://localhost:27017`) or have a MongoDB Atlas URI ready.
2. In your backend `.env` (or root `.env`), set:
   ```env
   MONGODB_URI=mongodb://localhost:27017/premium_cafe
   ```
3. Restart the backend server. The database handler will automatically connect and persist new inquiries and menu queries to MongoDB.

---

## 🔐 Environment Variables Reference

| Variable | Scope | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | Backend | `5000` | HTTP port for the Express API |
| `NODE_ENV` | Backend | `development` | Runtime environment (`development` / `production`) |
| `CLIENT_URL` | Backend | `http://localhost:5173` | Allowed CORS client origin |
| `MONGODB_URI` | Backend | `""` (Empty) | MongoDB connection string (Optional) |
| `VITE_API_URL` | Frontend | `http://localhost:5000/api` | Base URL for backend REST API |
| `VITE_WHATSAPP_NUMBER` | Frontend | `+12125558930` | Concierge WhatsApp contact number |

---

## 👥 Collaborative Team Roles

This repository is organized to enable seamless collaboration among specialized disciplines:
1. **Frontend Engineers**: Manage `src/components/`, `src/sections/`, `src/styles/`, and responsive layouts.
2. **UI/UX Designers**: Configure design tokens in `tailwind.config.js`, typography pairings, and gallery visual assets.
3. **Backend Engineers**: Extend routes in `backend/src/routes/`, controllers in `backend/src/controllers/`, and middleware.
4. **Database Architects**: Modify schemas in `backend/src/models/` and handle MongoDB migrations/seeders.
5. **QA & DevOps**: Oversee Vercel / Render deployment pipelines and end-to-end responsiveness audits.

---

## 📄 License
This project is open-source under the [MIT License](LICENSE). Handcrafted for **L'AURA Cafe & Roastery**.
