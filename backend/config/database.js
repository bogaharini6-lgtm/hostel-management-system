const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'harini28',
  database: process.env.DB_NAME || 'nexus_hostels',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 🔥 TEST CONNECTION
async function checkConnection() {
  try {
    const connection = await db.getConnection();
    console.log('✅ MySQL Connected Successfully');
    connection.release();
  } catch (error) {
    console.error('❌ MySQL Connection Failed:', error.message);
  }
}

checkConnection();

module.exports = db;