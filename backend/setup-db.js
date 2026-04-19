const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  let connection;

  try {
    console.log('Connecting to MySQL...');

    // Connect without database first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true
    });

    console.log('Connected to MySQL successfully!');

    // Create database if it doesn't exist
    await connection.query('CREATE DATABASE IF NOT EXISTS nexus_hostels');
    console.log('Database "nexus_hostels" created or already exists.');

    // Switch to the database
    await connection.query('USE nexus_hostels');

    // Read and execute the schema SQL
    const schemaPath = path.join(__dirname, 'database.sql');
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8');

    // Split SQL commands and execute them one by one
    const commands = schemaSQL.split(';').filter(cmd => cmd.trim().length > 0);

    for (let i = 0; i < commands.length; i++) {
      const command = commands[i].trim();
      if (command) {
        try {
          console.log(`Executing command ${i + 1}/${commands.length}...`);
          await connection.query(command);
        } catch (error) {
          console.log(`Command ${i + 1} failed:`, error.message);
          // Continue with other commands
        }
      }
    }

    console.log('Database schema setup completed!');

    // Create sample users with hashed passwords
    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash('password', 10);

    // Insert sample users (ignore if they already exist)
    try {
      // First check if users table exists and has the right structure
      const [tables] = await connection.query("SHOW TABLES LIKE 'users'");
      if (tables.length > 0) {
        console.log('Users table exists, skipping sample data insertion');
      } else {
        await connection.query(`
          INSERT INTO users (id, name, email, password, role, room_number, phone) VALUES
          (?, ?, ?, 'student', 'A-201', '+91 98765 43210'),
          (?, ?, ?, 'admin', NULL, '+91 98765 00000')
        `, [
          crypto.randomUUID(),
          'John Doe',
          'john@example.com',
          hashedPassword,
          crypto.randomUUID(),
          'Admin User',
          'admin@nexus.com',
          hashedPassword
        ]);

        console.log('Sample users created!');
        console.log('Email: john@example.com / admin@nexus.com');
        console.log('Password: password');
      }
    } catch (error) {
      console.log('Sample users creation failed:', error.message);
      console.log('You can create users through the API registration endpoint');
    }

  } catch (error) {
    console.error('Database setup failed:', error.message);
    console.log('\nMake sure:');
    console.log('1. MySQL is installed and running');
    console.log('2. Your .env file has correct DB credentials');
    console.log('3. The MySQL user has permissions to create databases');
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();