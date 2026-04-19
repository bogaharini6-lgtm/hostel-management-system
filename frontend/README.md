
# Nexus Hostels Management System

A modern, full-stack hostel management system with a beautiful Nebula Glass theme, built with React, TypeScript, and Node.js.

## Features

- **Student Dashboard**: Overview of room, fees, complaints, and notices
- **Complaints Management**: Submit and track maintenance issues
- **Fees Management**: View and pay hostel fees
- **Gate Pass System**: Request permission to leave campus
- **Laundry Booking**: Schedule laundry slots
- **Visitor Management**: Register and track visitors
- **IoT Integration**: Monitor room conditions (temperature, power usage)
- **Admin Panel**: Manage all aspects of the hostel
- **Real-time Notifications**: Stay updated with announcements and polls

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** with custom Nebula Glass theme
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **Axios** for API calls
- **Sonner** for toast notifications

### Backend
- **Node.js** with Express
- **MySQL** database
- **JWT** authentication
- **bcrypt** for password hashing
- **CORS** enabled

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Clone and Install Frontend

```bash
cd nexus
npm install
```

### 2. Setup Backend

```bash
cd ../backend
npm install
```

### 3. Configure Environment

Create `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=nexus_hostels
JWT_SECRET=your_secret_key_here
PORT=5000
```

### 4. Setup Database

Make sure MySQL is running, then:

```bash
npm run setup-db
```

This will create the database, tables, and insert sample data.

### 5. Start the Application

#### Backend (Terminal 1)
```bash
cd backend
npm run dev
```

#### Frontend (Terminal 2)
```bash
cd nexus
npm run dev
```

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## Sample Login Credentials

### Student Account
- **Email**: john@example.com
- **Password**: password

### Admin Account
- **Email**: admin@nexus.com
- **Password**: password

## API Documentation

The backend provides RESTful APIs for all features:

- `/api/auth/*` - Authentication
- `/api/complaints/*` - Complaints management
- `/api/fees/*` - Fee management
- `/api/gate-passes/*` - Gate pass system
- `/api/laundry/*` - Laundry booking
- `/api/notices/*` - Notices and announcements
- `/api/polls/*` - Polling system
- `/api/visitors/*` - Visitor management

## Development

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend Scripts
- `npm run dev` - Start with nodemon (auto-restart)
- `npm start` - Start production server
- `npm run setup-db` - Initialize database

## Project Structure

```
nexus/                    # Frontend
├── src/
│   ├── app/
│   │   ├── components/   # React components
│   │   ├── context/      # React context
│   │   ├── pages/        # Page components
│   │   ├── routes.tsx    # App routing
│   │   ├── services/     # API services
│   │   └── types.ts      # TypeScript types
│   └── styles/           # CSS and themes
└── backend/              # Backend
    ├── routes/           # API routes
    ├── middleware/       # Express middleware
    ├── config/           # Database config
    ├── database.sql      # Database schema
    └── server.js         # Main server file
```

## Features Overview

### For Students
- View room information and amenities
- Submit and track complaints
- View and pay fees
- Request gate passes
- Book laundry slots
- Register visitors
- Vote on polls
- View notices and announcements

### For Admins
- Manage all student data
- Handle complaints and maintenance
- Manage fees and payments
- Approve gate passes
- Create notices and polls
- Manage visitor requests
- View system analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
  