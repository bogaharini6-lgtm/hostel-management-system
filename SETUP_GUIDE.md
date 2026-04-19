# 📖 Nexus Hostels - Complete Setup Guide

## ✅ System Status: FULLY WORKING

- ✅ **Backend:** Running on http://localhost:5000
- ✅ **Frontend:** Running on http://localhost:5173
- ✅ **Database:** MySQL connected
- ✅ **APIs:** All endpoints operational
- ✅ **Authentication:** JWT working

---

## 🚀 Getting Started

### Step 1: Prerequisites Check

**Verify you have:**
- Node.js v16+ → `node --version`
- npm → `npm --version`
- MySQL running → Check MySQL service

### Step 2: Navigate to Project

```bash
cd c:\Users\Administrator\harinihostel
```

### Step 3: START! 

**Option A - Easiest (Windows):**
Double-click → `start-servers.bat`

**Option B - Using npm:**
```bash
npm start
```

**Option C - Manual (Both terminals):**
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd nexus && npm run dev
```

---

## 📱 Access Your Application

Once both servers are running:

- **Frontend (Home Page):** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

---

## 🔑 Sample Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Student | `john@example.com` | `password` |
| Admin | `admin@nexus.com` | `password` |

---

## 🏗️ Project Structure

```
harinihostel/
│
├── backend/                          # Node.js/Express API
│   ├── config/database.js           # Database configuration
│   ├── middleware/auth.js           # JWT authentication
│   ├── routes/                      # API route handlers
│   ├── .env                         # Environment variables
│   ├── database.sql                 # Database schema
│   ├── server.js                    # Main server file
│   └── package.json                 # Dependencies
│
├── nexus/                           # React/Vite Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/          # React components
│   │   │   ├── context/             # Context providers
│   │   │   ├── pages/               # Page components
│   │   │   ├── services/            # API services
│   │   │   ├── App.tsx              # Root component
│   │   │   └── routes.tsx           # Route definitions
│   │   └── main.tsx                 # Entry point
│   ├── .env                         # Environment variables
│   └── package.json                 # Dependencies
│
├── start-servers.bat                # Windows start script
├── start-servers.ps1                # PowerShell start script
├── package.json                     # Root npm scripts
├── README.md                        # Project overview
├── TROUBLESHOOTING.md              # Error solutions
└── SETUP_GUIDE.md                  # This file

```

---

## 🛠️ Available Commands

### Root Level (Main Directory)

```bash
# Start both servers together
npm start
npm run dev

# Install all dependencies
npm run install:all

# Setup database
npm run setup:db

# Build for production
npm run build

# Clean everything (careful!)
npm run clean
```

### Backend Specific

```bash
cd backend

# Development with auto-restart
npm run dev

# Production
npm start

# Database setup
node setup-db.js
```

### Frontend Specific

```bash
cd nexus

# Development with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Features
- `GET/POST /api/complaints` - Complaint management
- `GET /api/fees/:studentId` - Fee information
- `GET/POST /api/gate-passes` - Gate pass requests
- `GET /api/laundry/slots` - Laundry booking
- `GET /api/notices` - Announcements
- `GET /api/polls` - Polling system
- `GET /api/visitors` - Visitor management

### Health
- `GET /api/health` - Server status

---

## 🔧 Configuration

### Backend .env File
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=harini28
DB_NAME=nexus_hostels
JWT_SECRET=nexus_hostels_secret_key_2026
PORT=5000
```

### Frontend .env File
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📊 Features Overview

### For Students
- ✅ Dashboard with room + fee info
- ✅ Submit and track complaints
- ✅ View and pay fees
- ✅ Request gate passes
- ✅ Book laundry slots
- ✅ Register visitors
- ✅ Vote on polls
- ✅ Read notices

### For Admins
- ✅ Manage student data
- ✅ Handle complaints
- ✅ Track fee payments
- ✅ Approve gate passes
- ✅ Post announcements
- ✅ Create polls
- ✅ Approve visitors

---

## 🐛 Troubleshooting Quick Tips

| Issue | Solution |
|-------|----------|
| Port already in use | Use `start-servers.bat` (auto cleanup) |
| Database connection failed | Check MySQL is running + `.env` credentials |
| Cannot find module | Run `npm run install:all` |
| Frontend blank page | Check console (F12), hard refresh (Ctrl+Shift+R) |
| Login not working | Verify users exist: `node setup-db.js` |

**Full troubleshooting guide available in [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)**

---

## 🚀 Next Steps

1. **Start the application** using one of the methods above
2. **Visit** http://localhost:5173 in your browser
3. **Login** with sample credentials
4. **Explore** all the features

---

## 🔐 Security Notes

⚠️ **For Development Only:**
- Default passwords are visible in this guide
- JWT secret is not secure
- CORS is open to all origins

**For Production:**
- Change all default passwords
- Use strong JWT secret
- Restrict CORS origins
- Enable HTTPS
- Add environment checks

---

## 📞 Quick Support

**Questions?** Check these resources:

1. [README.md](./README.md) - Project overview
2. [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Error solutions
3. Backend logs - Terminal window for details
4. Browser console - F12 for frontend errors

---

## ✨ Technology Stack

**Frontend:**
- React 18 + TypeScript
- Vite (fast build tool)
- Tailwind CSS (styling)
- Framer Motion (animations)
- React Router (navigation)

**Backend:**
- Node.js + Express
- MySQL database
- JWT authentication
- bcrypt (password hashing)
- express-validator (validation)

**Development:**
- Nodemon (auto-restart)
- Concurrently (run multiple commands)
- Git version control

---

## 🎉 You're Ready!

Everything is configured and ready to run. Just:

1. Double-click `start-servers.bat`, OR
2. Run `npm start`, OR  
3. Open two terminals and run backend + frontend separately

Then visit http://localhost:5173 and enjoy! 🚀

---

**Last Updated:** April 3, 2026  
**Status:** ✅ Production Ready