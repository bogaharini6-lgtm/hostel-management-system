# Nexus Hostels Backend

Backend API for the Nexus Hostels management system built with Node.js, Express, and MySQL.

## Features

- **Authentication**: JWT-based authentication for students and admins
- **Complaints Management**: Students can submit complaints, admins can manage them
- **Fees Management**: Track and manage student fees
- **Gate Pass System**: Request and manage gate passes
- **Laundry Booking**: Book laundry slots
- **Notices & Announcements**: Admin can post notices
- **Polling System**: Create and vote on polls
- **Visitor Management**: Manage visitor requests

## Setup

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)

### Installation

1. Clone the repository and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the backend directory with:
   ```
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=nexus_hostels
   JWT_SECRET=your_secret_key_here
   PORT=5000
   ```

4. Set up the database:
   - Create a MySQL database named `nexus_hostels`
   - Run the SQL script in `database.sql` to create tables and insert sample data

5. Start the server:
   ```bash
   npm run dev  # For development with nodemon
   npm start    # For production
   ```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### Complaints
- `GET /api/complaints` - Get complaints (user's or all for admin)
- `POST /api/complaints` - Create new complaint
- `PUT /api/complaints/:id` - Update complaint status (admin only)
- `DELETE /api/complaints/:id` - Delete complaint (admin only)

### Fees
- `GET /api/fees/:studentId` - Get fees for a student
- `POST /api/fees/:feeId/pay` - Pay a fee
- `POST /api/fees` - Create new fee (admin only)

### Gate Passes
- `GET /api/gate-passes` - Get gate passes
- `POST /api/gate-passes` - Create gate pass request
- `PUT /api/gate-passes/:id` - Update gate pass (admin only)

### Laundry
- `GET /api/laundry/slots` - Get available laundry slots
- `POST /api/laundry/book` - Book a laundry slot
- `POST /api/laundry/cancel` - Cancel laundry booking

### Notices
- `GET /api/notices` - Get all notices
- `POST /api/notices` - Create notice (admin only)

### Polls
- `GET /api/polls` - Get all polls
- `POST /api/polls/:id/vote` - Vote on a poll
- `POST /api/polls` - Create poll (admin only)

### Visitors
- `GET /api/visitors` - Get visitors
- `POST /api/visitors` - Create visitor request
- `PUT /api/visitors/:id/approve` - Approve/reject visitor (admin only)

## Connecting to Frontend

The frontend is already configured to connect to this backend. Make sure the API base URL in the frontend matches your backend URL.

## Sample Data

The database includes sample users:
- **Student**: john@example.com / password
- **Admin**: admin@nexus.com / password

## Development

- Use `npm run dev` for development with auto-restart
- The server uses CORS to allow requests from the frontend
- All routes except notices and polls require authentication
- Admin-only routes check for `role: 'admin'` in the JWT token