# Nexus Hostels - Full-Stack Application

A modern, full-stack hostel management system with a beautiful Nebula Glass theme.

## ⚡ QUICK START (EASIEST WAY)

**Just double-click:** `start-servers.bat` 

This will:
- ✅ Stop any old processes
- ✅ Start backend on http://localhost:5000
- ✅ Start frontend on http://localhost:5173

---

⚠️ **Having issues?** Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for solutions!

## 🚀 Quick Start

### Option 1: One-Click Start (Recommended)
Double-click the `start-servers.bat` file in the root directory to start both servers automatically!

### Option 2: Using npm Scripts
```bash
# Install all dependencies (first time only)
npm run install:all

# Start both servers in development mode
npm start
# or
npm run dev

# Start in production mode
npm run start:prod
```

### Option 3: Manual Terminal Commands
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd nexus && npm run dev
```

### Option 4: PowerShell Script
```powershell
.\start-servers.ps1
```

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## 🗄️ Database Setup

Run this once to set up the database:
```bash
npm run setup:db
```

## 🌐 Access the Application

Once both servers are running:
- **Frontend**: http://localhost:5173 (or next available port)
- **Backend API**: http://localhost:5000

## 🔑 Sample Login Credentials

- **Student**: `john@example.com` / `password`
- **Admin**: `admin@nexus.com` / `password`

## 📁 Project Structure

```
harinihostel/
├── backend/           # Node.js/Express API server
├── nexus/            # React/Vite frontend application
├── start-servers.bat # Windows batch script
├── start-servers.ps1 # PowerShell script
└── package.json      # Root npm scripts
```

## 🛠️ Available Scripts

### Root Level Scripts
- `npm start` - Start both servers in development mode
- `npm run install:all` - Install dependencies for all parts
- `npm run setup:db` - Initialize database
- `npm run build` - Build frontend for production

### Backend Scripts (cd backend)
- `npm run dev` - Start backend with nodemon
- `npm start` - Start backend in production

### Frontend Scripts (cd nexus)
- `npm run dev` - Start frontend with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Features

- ✅ User authentication & registration
- ✅ Dashboard with real-time stats
- ✅ Complaints management
- ✅ Fee tracking & payments
- ✅ Gate pass requests
- ✅ Laundry slot booking
- ✅ Notice board
- ✅ Visitor management
- ✅ Polling system
- ✅ IoT data monitoring
- ✅ Admin panel

## 🔧 Development

The application uses:
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, MySQL, JWT
- **Database**: MySQL with proper schemas

## 📝 Notes

- The batch file (.bat) is the easiest way to start both servers
- The npm scripts use `concurrently` to run both servers in one terminal
- Frontend will automatically find an available port if 5173 is in use
- Backend runs on port 5000 by default

## 🐛 Troubleshooting

**Port already in use?**
- Frontend will automatically try the next available port
- For backend, change the PORT in `backend/.env`

**Database connection issues?**
- Make sure MySQL is running
- Check credentials in `backend/.env`
- Run `npm run setup:db` to initialize database

**Permission issues?**
- Run terminals as Administrator if needed
- Check MySQL user permissions

---

**Happy coding! 🎉**