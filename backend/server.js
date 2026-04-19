const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection test
const db = require('./config/database');

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-here';

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));
app.use('/api/fees', require('./routes/fees'));
app.use('/api/gate-passes', require('./routes/gatePasses'));
app.use('/api/laundry', require('./routes/laundry'));
app.use('/api/notices', require('./routes/notices'));
app.use('/api/polls', require('./routes/polls'));
app.use('/api/visitors', require('./routes/visitors'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Nexus Hostels API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});

module.exports = app;