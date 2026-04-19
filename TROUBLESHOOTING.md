# 🔧 Nexus Hostels - Troubleshooting Guide

## Common Issues & Solutions

### ❌ Error: Port Already in Use

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution 1: Use the Updated Start Script (Recommended)**
- Double-click `start-servers.bat` - it automatically cleans up old processes

**Solution 2: Manual Port Cleanup**

**Windows (PowerShell/CMD):**
```batch
REM Find and list processes on port 5000
netstat -ano | findstr :5000

REM Kill the process (replace 1234 with actual PID)
taskkill /PID 1234 /F

REM For frontend port 5173
netstat -ano | findstr :5173
taskkill /PID 1234 /F
```

**macOS/Linux:**
```bash
# Find process on port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# For frontend port 5173
lsof -i :5173
kill -9 <PID>
```

---

### ❌ Error: Database Connection Failed

**Error Message:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solutions:**

1. **Check MySQL is Running**
   - Windows: Task Manager → Services → MySQL → Running
   - macOS: `brew services list`
   - Linux: `systemctl status mysql`

2. **Verify Connection Credentials**
   - Check `backend/.env` file
   - DB_HOST, DB_USER, DB_PASSWORD must match your MySQL setup
   - Default: `root` user with password `harini28`

3. **Create Database**
   ```bash
   cd backend
   node setup-db.js
   ```

4. **Test MySQL Connection**
   ```bash
   mysql -h localhost -u root -p
   ```

---

### ❌ Error: Cannot Find Module

**Error Message:**
```
Cannot find module 'express'
```

**Solution:**

1. **Install Dependencies**
   ```bash
   # Install all dependencies
   npm run install:all

   # Or individually
   cd backend && npm install
   cd ../nexus && npm install
   ```

2. **Clear node_modules and Reinstall**
   ```bash
   cd backend
   rm -r node_modules
   npm install
   ```

---

### ❌ Error: API Connection Refused

**Frontend Shows: Cannot reach backend API**

**Solutions:**

1. **Start Backend First**
   - Backend must be running before frontend tries to connect
   - Backend: http://localhost:5000
   - Frontend: http://localhost:5173

2. **Check API URL**
   - `nexus/.env` should contain:
     ```
     VITE_API_URL=http://localhost:5000/api
     ```

3. **Verify CORS is Enabled**
   - Backend `server.js` should have:
     ```javascript
     app.use(cors());
     ```

4. **Test Backend Health**
   ```bash
   curl http://localhost:5000/api/health
   ```

---

### ❌ Error: npm start Fails

**Solution:**

1. **Check npm Installed Globally**
   ```bash
   npm --version
   node --version
   ```

2. **Install concurrently Package**
   ```bash
   cd c:\Users\Administrator\harinihostel
   npm install concurrently --save-dev
   ```

3. **Use Individual Commands Instead**
   ```bash
   # Terminal 1
   cd backend && npm run dev

   # Terminal 2
   cd nexus && npm run dev
   ```

---

### ❌ Error: "Hot reload not working"

**Solution:**

1. **Restart Vite Dev Server**
   ```bash
   # Press Ctrl+C in terminal
   # Then restart
   npm run dev
   ```

2. **Clear Browser Cache**
   - Press `Ctrl+Shift+Delete` (Chrome/Edge)
   - Hard refresh: `Ctrl+Shift+R`

3. **Check File Permissions**
   - Ensure write permissions in `nexus/src` directory

---

### ❌ Error: "Login fails silently"

**Solutions:**

1. **Verify Database Has Users**
   ```bash
   mysql -u root -p harini28 nexus_hostels
   SELECT * FROM users;
   ```

2. **Check Backend Logs**
   - Look at backend terminal for error messages
   - Check `backend/server.js` console output

3. **Test API Directly**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"john@example.com","password":"password"}'
   ```

4. **Create Test User**
   ```bash
   cd backend
   node setup-db.js
   ```

---

### ❌ Error: "Frontend shows blank page"

**Solutions:**

1. **Check Console Errors**
   - Open browser DevTools: `F12`
   - Check Console tab for errors

2. **Verify Vite Config**
   - Check `nexus/vite.config.ts`
   - Ensure all required configs are present

3. **Clear Browser Cache**
   - Hard refresh: `Ctrl+Shift+R`
   - Clear localStorage: Dev Tools → Application → Local Storage → Clear

4. **Restart Frontend Server**
   ```bash
   # Ctrl+C in terminal
   npm run dev
   ```

---

### ⚠️ Warning: Deprecation Warnings in Console

**Messages Like:**
```
(node:xxxx) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized
```

**Status:** ✅ **These are just warnings, not errors. The application works fine.**

**To suppress:**
- These warnings don't affect functionality
- They come from dependencies (mysql2 library)
- Can be ignored

---

## 🚀 Quick Restart Procedure

If everything fails, try a complete restart:

1. **Kill All Node Processes**
   ```batch
   REM Windows
   taskkill /F /IM node.exe

   REM PowerShell
   Get-Process node | Stop-Process -Force
   ```

2. **Kill All Port Holders**
   ```batch
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F

   netstat -ano | findstr :5173
   taskkill /PID <PID> /F
   ```

3. **Clean Install**
   ```bash
   cd c:\Users\Administrator\harinihostel
   npm run clean
   npm run install:all
   npm run setup:db
   npm start
   ```

---

## 📊 Health Check Commands

**Backend Health:**
```bash
curl http://localhost:5000/api/health
```

**Frontend Access:**
```bash
# Should show HTML or redirect to /login
curl http://localhost:5173
```

**MySQL Connection:**
```bash
mysql -h localhost -u root -p harini28 nexus_hostels -e "SELECT 1;"
```

---

## 📞 Support Information

### Default Credentials
- **Student Email:** `john@example.com`
- **Student Password:** `password`
- **Admin Email:** `admin@nexus.com`
- **Admin Password:** `password`

### Key Files
- Backend config: `backend/.env`
- Frontend config: `nexus/.env`
- Database schema: `backend/database.sql`
- Start scripts: `start-servers.bat`, `start-servers.ps1`

### Useful Directories
- Backend: `c:\Users\Administrator\harinihostel\backend`
- Frontend: `c:\Users\Administrator\harinihostel\nexus`
- Root: `c:\Users\Administrator\harinihostel`

---

## ✅ System Status

**Last Verified:** April 3, 2026
- ✅ Backend: Running on port 5000
- ✅ Frontend: Running on port 5173
- ✅ Database: MySQL connected
- ✅ All API endpoints: Working
- ✅ Authentication: Functional
- ✅ Database schema: Created

---

**Still having issues?** Check the console output for specific error messages and match them against this guide.

Good luck! 🍀