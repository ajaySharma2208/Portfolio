# Ajay Sharma — Full-Stack MERN Portfolio & Admin CMS

A modern, recruiter-focused personal portfolio built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), Tailwind CSS, Framer Motion, and React Router DOM, featuring a complete JWT-authenticated **Admin Dashboard** to manage every section dynamically.

## Standard Project Structure

```text
My Potfolio/
├── client/                         # React + Vite + Tailwind CSS Frontend
│   ├── public/                     # Static assets (project mockup images)
│   ├── src/
│   │   ├── assets/                 # Resume PDF & icons
│   │   ├── components/
│   │   │   ├── admin/              # Modular CMS editors (Hero, About, Skills, Projects, Education, etc.)
│   │   │   ├── common/             # Shared UI (Navbar, Footer, Spinner)
│   │   │   └── sections/           # Portfolio sections (Hero, About, Skills, Experience, Projects, Education, Certs, Contact)
│   │   ├── context/                # PortfolioContext & state store
│   │   ├── data/                   # Default portfolio seed fallback
│   │   ├── layouts/                # RootLayout (Navbar/Footer & route transitions)
│   │   ├── pages/                  # MainPortfolio, AdminPage, ProjectDetail pages
│   │   ├── routes/                 # AppRoutes (React Router + lazy loading)
│   │   ├── services/               # HTTP API client (api.js)
│   │   ├── utils/                  # Icon registry
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
├── server/                         # Node.js + Express + MongoDB Backend (MVC)
│   ├── config/                     # MongoDB connection (db.js)
│   ├── controllers/                # Route controllers (auth, portfolio, messages)
│   ├── data/                       # Default MongoDB seed data
│   ├── middleware/                 # JWT auth guard & error handlers
│   ├── models/                     # Mongoose schemas (Portfolio, AdminUser, ContactMessage)
│   ├── routes/                     # Express REST API routes
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── package.json                    # Root orchestrator scripts
└── README.md
```

## Quick Start

1. **Configure Environment Variables**:
   - Copy `server/.env.example` to `server/.env` and set your `MONGO_URI` and `JWT_SECRET`.
2. **Install Dependencies** (already installed if cloned locally, otherwise run):
   ```bash
   npm run install:all
   ```
3. **Run Backend (Terminal 1)**:
   ```bash
   npm run server
   ```
4. **Run Frontend (Terminal 2)**:
   ```bash
   npm run client
   ```
5. **Open Admin CMS**:
   - Visit `http://localhost:5173/admin`
