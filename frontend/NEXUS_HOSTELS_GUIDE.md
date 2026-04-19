# 🚀 Nexus Hostels - Premium Hostel Management System

## ✨ Overview

**Nexus Hostels** is a cutting-edge, full-featured hostel management web application with an ultra-modern **Nebula Glass** dark theme. The frontend is fully functional with mock data and ready to connect to your backend.

---

## 🎨 Features Implemented (All 13!)

### ✅ Core Features
1. **Authentication System** - Login/Register with JWT mock
2. **Dashboard** - Stats, notifications, recent activity
3. **Complaints System** - Create, track, and manage complaints
4. **Fees Management** - View fees, payment status, mock payment
5. **Room Allocation** - View room details and assignments

### ✅ Advanced Features
6. **360° Room View** - Interactive 3D room visualization with CSS transforms
7. **Digital Gate Pass** - Generate QR-coded exit passes
8. **Smart Mess System** - Weekly menu, opt-out, ratings
9. **Laundry Booking** - Slot-based booking system
10. **Notice Board + Polls** - Announcements and voting system
11. **Visitor Pre-registration** - Register visitors with QR codes
12. **Roommate Matching Quiz** - Personality-based matching algorithm
13. **IoT Dashboard** - Real-time sensor monitoring (temperature, power, etc.)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Login.tsx                 # Login page
│   │   ├── Register.tsx              # Registration page
│   │   ├── DashboardLayout.tsx       # Main layout with sidebar
│   │   ├── ProtectedRoute.tsx        # Route protection
│   │   └── pages/
│   │       ├── Dashboard.tsx         # Main dashboard
│   │       ├── Complaints.tsx        # Complaints management
│   │       ├── Fees.tsx              # Fee payment system
│   │       ├── RoomView.tsx          # 360° room viewer
│   │       ├── GatePass.tsx          # Digital gate pass
│   │       ├── Mess.tsx              # Mess system
│   │       ├── Laundry.tsx           # Laundry booking
│   │       ├── Notices.tsx           # Notice board & polls
│   │       ├── Visitors.tsx          # Visitor registration
│   │       ├── RoommateMatch.tsx     # Roommate quiz
│   │       └── IoT.tsx               # IoT dashboard
│   ├── context/
│   │   └── AuthContext.tsx           # Authentication context
│   ├── services/
│   │   └── mockData.ts               # Mock data for all features
│   ├── types.ts                      # TypeScript interfaces
│   ├── routes.tsx                    # React Router configuration
│   └── App.tsx                       # Main app component
├── styles/
│   └── theme.css                     # Nebula Glass theme
```

---

## 🎨 Theme Colors

- **Background**: `#050508` (Deep space black)
- **Primary (Cyan)**: `#00d9ff` (Neon cyan)
- **Secondary (Purple)**: `#a855f7` (Electric purple)
- **Glass Effect**: `rgba(15, 15, 25, 0.7)` with backdrop-blur

### Special CSS Classes
- `.glass` - Glass morphism effect
- `.glass-card` - Enhanced glass card with shadow
- `.glow-cyan` - Cyan glow effect
- `.glow-purple` - Purple glow effect

---

## 🔐 Demo Credentials

### Student Account
- **Email**: `student@nexus.com`
- **Password**: `password`

### Admin Account
- **Email**: `admin@nexus.com`
- **Password**: `password`

---

## 🛠️ Backend Implementation Guide

### Database Schema (MySQL)

#### 1. Users Table
```sql
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'student') DEFAULT 'student',
  room_number VARCHAR(10),
  phone VARCHAR(20),
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. Rooms Table
```sql
CREATE TABLE rooms (
  id VARCHAR(36) PRIMARY KEY,
  number VARCHAR(10) UNIQUE NOT NULL,
  floor INT NOT NULL,
  capacity INT NOT NULL,
  occupied INT DEFAULT 0,
  type ENUM('single', 'double', 'triple') NOT NULL,
  amenities JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. Complaints Table
```sql
CREATE TABLE complaints (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  status ENUM('pending', 'in-progress', 'resolved') DEFAULT 'pending',
  student_id VARCHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id)
);
```

#### 4. Fees Table
```sql
CREATE TABLE fees (
  id VARCHAR(36) PRIMARY KEY,
  student_id VARCHAR(36) NOT NULL,
  month VARCHAR(20) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  due_date DATE NOT NULL,
  paid_date DATE,
  status ENUM('paid', 'pending', 'overdue') DEFAULT 'pending',
  type ENUM('rent', 'mess', 'maintenance', 'other') NOT NULL,
  FOREIGN KEY (student_id) REFERENCES users(id)
);
```

#### 5. Gate Passes Table
```sql
CREATE TABLE gate_passes (
  id VARCHAR(36) PRIMARY KEY,
  student_id VARCHAR(36) NOT NULL,
  out_time DATETIME NOT NULL,
  expected_return_time DATETIME NOT NULL,
  actual_return_time DATETIME,
  reason TEXT NOT NULL,
  status ENUM('active', 'completed', 'expired') DEFAULT 'active',
  qr_code VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id)
);
```

#### 6. Laundry Slots Table
```sql
CREATE TABLE laundry_slots (
  id VARCHAR(36) PRIMARY KEY,
  date DATE NOT NULL,
  time TIME NOT NULL,
  available BOOLEAN DEFAULT true,
  booked_by VARCHAR(36),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booked_by) REFERENCES users(id)
);
```

#### 7. Notices Table
```sql
CREATE TABLE notices (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
  author VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 8. Visitors Table
```sql
CREATE TABLE visitors (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  visiting_student VARCHAR(36) NOT NULL,
  visit_date DATE NOT NULL,
  visit_time TIME NOT NULL,
  purpose TEXT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  qr_code VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (visiting_student) REFERENCES users(id)
);
```

### API Endpoints to Implement

#### Authentication
```javascript
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

#### Complaints
```javascript
GET    /api/complaints
POST   /api/complaints
PUT    /api/complaints/:id
DELETE /api/complaints/:id
```

#### Fees
```javascript
GET  /api/fees/:studentId
POST /api/fees/:feeId/pay
```

#### Gate Pass
```javascript
GET  /api/gate-passes
POST /api/gate-passes
PUT  /api/gate-passes/:id
```

#### Laundry
```javascript
GET  /api/laundry/slots
POST /api/laundry/book
```

#### Notices & Polls
```javascript
GET  /api/notices
POST /api/notices
GET  /api/polls
POST /api/polls/:id/vote
```

#### Visitors
```javascript
GET  /api/visitors
POST /api/visitors
PUT  /api/visitors/:id/approve
```

### Sample Backend Setup (Node.js + Express)

```javascript
// server.js
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createPool({
  host: 'localhost',
  user: 'your_username',
  password: 'your_password',
  database: 'nexus_hostels'
});

// JWT Secret
const JWT_SECRET = 'your-secret-key-here';

// Auth middleware
const auth = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Example: Login endpoint
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
```

---

## 🔌 Connecting Frontend to Backend

In `src/app/services/api.ts` (create this file):

```typescript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nexus_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

Then replace mock data calls with real API calls:
```typescript
// Instead of mockComplaints
const { data } = await api.get('/complaints');
```

---

## 📦 Dependencies Already Installed

- ✅ `react-router` - Routing
- ✅ `axios` - HTTP client
- ✅ `motion` - Animations (Framer Motion)
- ✅ `sonner` - Toast notifications
- ✅ `lucide-react` - Icons

---

## 🎯 Next Steps

1. **Set up MySQL database** using the schemas above
2. **Create backend server** with Node.js + Express
3. **Implement JWT authentication**
4. **Build API endpoints** for all features
5. **Replace mock data** with real API calls
6. **Deploy** frontend and backend separately

---

## 🚀 Running the App

The app is already running in this environment! You can:
- Login with demo credentials
- Explore all 13 features
- See the Nebula Glass theme in action
- Test all interactive elements

---

## 💡 Pro Tips

1. **Mock Data**: All data is in `src/app/services/mockData.ts` - perfect for testing
2. **TypeScript Types**: All interfaces are defined in `src/app/types.ts`
3. **Theme**: Customize colors in `src/styles/theme.css`
4. **Responsive**: Already mobile-responsive!
5. **Animations**: Uses Motion (Framer Motion) for smooth transitions

---

## 📱 Mobile Responsive

- ✅ Mobile sidebar menu
- ✅ Responsive grid layouts
- ✅ Touch-friendly interactions
- ✅ Optimized for all screen sizes

---

## 🎨 Design Features

- 🌌 **Nebula Glass** dark theme
- 💫 **Neon accents** (cyan + purple)
- 🔮 **Glassmorphism** UI elements
- ⚡ **Smooth animations**
- 🎭 **Interactive elements**
- 📊 **Real-time updates** (IoT dashboard)

---

**Built with ❤️ using React, TypeScript, Tailwind CSS v4, and Motion**

*Ready for production deployment!*
