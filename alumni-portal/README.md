# 🎓 GEC Patan Alumni Portal

Full-stack alumni management system built with **React + Vite** (frontend) and **Express + MongoDB** (backend).

---

## 🗂 Project Structure

```
alumni-portal/
├── backend/          Express + MongoDB API
│   ├── src/
│   │   ├── index.js          Entry point
│   │   ├── seed.js           Demo data seeder
│   │   ├── middleware/
│   │   │   └── auth.js       JWT + role guard
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Event.js
│   │   │   └── Job.js
│   │   └── routes/
│   │       ├── auth.js       /api/auth/*
│   │       ├── admin.js      /api/admin/*
│   │       └── content.js    /api/events, /api/jobs
│   ├── .env
│   └── package.json
│
└── frontend/         React + Vite + Tailwind
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx           All routes
    │   ├── api.js            Axios instance
    │   ├── index.css         Global styles + animations
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx      Auto-sliding carousel
    │   │   ├── HomeSection.jsx  StatsBar, News, Events, Footer
    │   │   └── ProtectedRoute.jsx
    │   └── pages/
    │       ├── Home.jsx
    │       ├── Login.jsx
    │       ├── Register.jsx  Role picker (alumni / student)
    │       ├── Dashboard.jsx
    │       ├── Profile.jsx
    │       ├── Events.jsx
    │       ├── Jobs.jsx
    │       ├── Directory.jsx
    │       ├── Admin.jsx     Full admin panel
    │       └── Misc.jsx      PendingApproval, NotFound
    ├── index.html
    └── package.json
```

---

## ⚡ Prerequisites

- **Node.js** v18+
- **MongoDB** running locally (or MongoDB Atlas URI)

---

## 🚀 Setup & Run

### 1. Backend

```bash
cd backend
npm install

# Copy env (already done) — edit MONGO_URI if needed
cp .env.example .env

# Start server
npm run dev          # nodemon (auto-restart)
# or
npm start            # plain node
```

Server runs at **http://localhost:5000**

### 2. Seed Demo Data

```bash
cd backend
node src/seed.js
```

This creates:
| Role    | Email                        | Password   |
|---------|------------------------------|------------|
| Admin   | admin@gecpatan.ac.in         | admin123   |
| Alumni  | alumni@gecpatan.ac.in        | alumni123  |
| Student | student@gecpatan.ac.in       | student123 |

Also creates 3 sample events and 3 sample jobs.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173** (proxies `/api` → backend automatically via Vite).

---

## 👥 Roles & Permissions

| Feature                    | Public | Student | Alumni (approved) | Admin |
|----------------------------|:------:|:-------:|:-----------------:|:-----:|
| View home / events / jobs  | ✅     | ✅      | ✅                | ✅    |
| Register / Login           | ✅     | —       | —                 | —     |
| Dashboard                  | ❌     | ✅      | ✅                | ✅    |
| Alumni Directory           | ❌     | ✅      | ✅                | ✅    |
| Edit Profile               | ❌     | ✅      | ✅                | ✅    |
| Attend Events              | ❌     | ✅      | ✅                | ✅    |
| Post Jobs                  | ❌     | ❌      | ✅                | ✅    |
| Create Events              | ❌     | ❌      | ❌                | ✅    |
| Approve Alumni             | ❌     | ❌      | ❌                | ✅    |
| Manage Users               | ❌     | ❌      | ❌                | ✅    |
| Admin Panel                | ❌     | ❌      | ❌                | ✅    |

> Alumni accounts require **admin approval** before full access is granted.

---

## 🔌 API Reference

### Auth
| Method | Endpoint              | Auth     | Description         |
|--------|-----------------------|----------|---------------------|
| POST   | /api/auth/register    | Public   | Register new user   |
| POST   | /api/auth/login       | Public   | Login               |
| GET    | /api/auth/me          | Bearer   | Get current user    |
| PUT    | /api/auth/update-profile | Bearer | Update profile    |

### Events
| Method | Endpoint                  | Auth         | Description         |
|--------|---------------------------|--------------|---------------------|
| GET    | /api/events               | Public       | List all events     |
| POST   | /api/events               | Admin        | Create event        |
| POST   | /api/events/:id/attend    | Any user     | Toggle attendance   |
| DELETE | /api/events/:id           | Admin        | Delete event        |

### Jobs
| Method | Endpoint      | Auth           | Description     |
|--------|---------------|----------------|-----------------|
| GET    | /api/jobs     | Public         | List all jobs   |
| POST   | /api/jobs     | Alumni / Admin | Post a job      |
| DELETE | /api/jobs/:id | Owner / Admin  | Delete a job    |

### Admin
| Method | Endpoint                          | Auth  | Description          |
|--------|-----------------------------------|-------|----------------------|
| GET    | /api/admin/users                  | Admin | List users           |
| GET    | /api/admin/stats                  | Admin | Dashboard stats      |
| PATCH  | /api/admin/users/:id/approve      | Admin | Approve alumni       |
| PATCH  | /api/admin/users/:id/role         | Admin | Change role          |
| PATCH  | /api/admin/users/:id/toggle-active| Admin | Activate/deactivate  |
| DELETE | /api/admin/users/:id              | Admin | Delete user          |

---

## 🛠 Tech Stack

**Frontend:** React 18, Vite, React Router v6, Tailwind CSS, Axios  
**Backend:** Node.js, Express 4, MongoDB, Mongoose, JWT, bcryptjs  
**Fonts:** Playfair Display + DM Sans (Google Fonts)
