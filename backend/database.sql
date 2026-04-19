-- Nexus Hostels Database Schema

CREATE DATABASE IF NOT EXISTS nexus_hostels;
USE nexus_hostels;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'student') DEFAULT 'student',
  room_number VARCHAR(10),
  phone VARCHAR(20),
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id VARCHAR(36) PRIMARY KEY,
  number VARCHAR(10) UNIQUE NOT NULL,
  floor INT NOT NULL,
  capacity INT NOT NULL,
  occupied INT DEFAULT 0,
  type ENUM('single', 'double', 'triple') NOT NULL,
  amenities JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Complaints table
CREATE TABLE IF NOT EXISTS complaints (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  status ENUM('pending', 'in-progress', 'resolved') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  student_id VARCHAR(36) NOT NULL
);

-- Fees table
CREATE TABLE IF NOT EXISTS fees (
  id VARCHAR(36) PRIMARY KEY,
  student_id VARCHAR(36) NOT NULL,
  month VARCHAR(20) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  due_date DATE NOT NULL,
  paid_date DATE,
  status ENUM('paid', 'pending', 'overdue') DEFAULT 'pending',
  type ENUM('rent', 'mess', 'maintenance', 'other') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gate passes table
CREATE TABLE IF NOT EXISTS gate_passes (
  id VARCHAR(36) PRIMARY KEY,
  student_id VARCHAR(36) NOT NULL,
  out_time DATETIME NOT NULL,
  expected_return_time DATETIME NOT NULL,
  actual_return_time DATETIME,
  reason TEXT NOT NULL,
  status ENUM('active', 'completed', 'expired') DEFAULT 'active',
  qr_code VARCHAR(50) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Laundry slots table
CREATE TABLE IF NOT EXISTS laundry_slots (
  id VARCHAR(36) PRIMARY KEY,
  date DATE NOT NULL,
  time TIME NOT NULL,
  available BOOLEAN DEFAULT TRUE,
  booked_by VARCHAR(36),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(date, time)
);

-- Notices table
CREATE TABLE IF NOT EXISTS notices (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
  author VARCHAR(36) NOT NULL
);

-- Polls table
CREATE TABLE IF NOT EXISTS polls (
  id VARCHAR(36) PRIMARY KEY,
  question TEXT NOT NULL,
  options JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ends_at DATETIME NOT NULL,
  total_votes INT DEFAULT 0
);

-- Poll votes table
CREATE TABLE IF NOT EXISTS poll_votes (
  id VARCHAR(36) PRIMARY KEY,
  poll_id VARCHAR(36) NOT NULL,
  user_id VARCHAR(36) NOT NULL,
  option_id VARCHAR(36) NOT NULL,
  voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(poll_id, user_id)
);

-- Visitors table
CREATE TABLE IF NOT EXISTS visitors (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  visiting_student VARCHAR(36) NOT NULL,
  visit_date DATE NOT NULL,
  visit_time TIME NOT NULL,
  purpose TEXT NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  qr_code VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- IoT data table (for future expansion)
CREATE TABLE IF NOT EXISTS iot_data (
  id VARCHAR(36) PRIMARY KEY,
  room_id VARCHAR(36),
  temperature DECIMAL(5,2),
  humidity DECIMAL(5,2),
  power_usage DECIMAL(10,2),
  water_usage DECIMAL(10,2),
  occupancy INT,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key constraints after table creation
-- ALTER TABLE complaints ADD CONSTRAINT fk_complaints_student FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE;
-- ALTER TABLE fees ADD CONSTRAINT fk_fees_student FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE;
-- ALTER TABLE gate_passes ADD CONSTRAINT fk_gate_passes_student FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE;
-- ALTER TABLE laundry_slots ADD CONSTRAINT fk_laundry_slots_booked_by FOREIGN KEY (booked_by) REFERENCES users(id) ON DELETE SET NULL;
-- ALTER TABLE notices ADD CONSTRAINT fk_notices_author FOREIGN KEY (author) REFERENCES users(id) ON DELETE CASCADE;
-- ALTER TABLE poll_votes ADD CONSTRAINT fk_poll_votes_poll FOREIGN KEY (poll_id) REFERENCES polls(id) ON DELETE CASCADE;
-- ALTER TABLE poll_votes ADD CONSTRAINT fk_poll_votes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
-- ALTER TABLE visitors ADD CONSTRAINT fk_visitors_student FOREIGN KEY (visiting_student) REFERENCES users(id) ON DELETE CASCADE;
-- ALTER TABLE iot_data ADD CONSTRAINT fk_iot_data_room FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE;

-- Insert sample data
-- INSERT IGNORE INTO users (id, name, email, password, role, room_number, phone) VALUES
-- ('550e8400-e29b-41d4-a716-446655440000', 'John Doe', 'john@example.com', '$2b$10$example.hash.here', 'student', 'A-201', '+91 98765 43210'),
-- ('550e8400-e29b-41d4-a716-446655440001', 'Admin User', 'admin@nexus.com', '$2b$10$example.hash.here', 'admin', NULL, '+91 98765 00000');

-- INSERT IGNORE INTO rooms (id, number, floor, capacity, occupied, type, amenities) VALUES
-- ('550e8400-e29b-41d4-a716-446655440002', 'A-201', 2, 2, 2, 'double', '["WiFi", "AC", "Attached Bathroom", "Study Table"]'),
-- ('550e8400-e29b-41d4-a716-446655440003', 'A-202', 2, 3, 1, 'triple', '["WiFi", "Fan", "Common Bathroom", "Study Table", "Wardrobe"]');

-- INSERT IGNORE INTO room_assignments (id, user_id, room_id) VALUES ('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440002');