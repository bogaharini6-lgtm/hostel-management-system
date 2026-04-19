const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get visitors
router.get('/', auth, async (req, res) => {
  try {
    let query;
    let params;

    if (req.user.role === 'admin') {
      query = `
        SELECT v.*, u.name as visiting_student_name
        FROM visitors v
        JOIN users u ON v.visiting_student = u.id
        ORDER BY v.created_at DESC
      `;
      params = [];
    } else {
      query = `
        SELECT v.*, u.name as visiting_student_name
        FROM visitors v
        JOIN users u ON v.visiting_student = u.id
        WHERE v.visiting_student = ?
        ORDER BY v.created_at DESC
      `;
      params = [req.user.id];
    }

    const [visitors] = await db.query(query, params);
    res.json(visitors);
  } catch (error) {
    console.error('Get visitors error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create visitor request
router.post('/', [
  auth,
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('phone').isMobilePhone().withMessage('Valid phone number required'),
  body('visitDate').isISO8601().withMessage('Valid visit date required'),
  body('visitTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid time format required (HH:MM)'),
  body('purpose').trim().isLength({ min: 5 }).withMessage('Purpose must be at least 5 characters')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, phone, visitDate, visitTime, purpose } = req.body;

  try {
    // Generate QR code
    const qrCode = 'VIS-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    const [result] = await db.query(
      'INSERT INTO visitors (name, phone, visiting_student, visit_date, visit_time, purpose, qr_code) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, phone, req.user.id, visitDate, visitTime, purpose, qrCode]
    );

    const [visitors] = await db.query(`
      SELECT v.*, u.name as visiting_student_name
      FROM visitors v
      JOIN users u ON v.visiting_student = u.id
      WHERE v.id = ?
    `, [result.insertId]);

    res.status(201).json(visitors[0]);
  } catch (error) {
    console.error('Create visitor error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Approve/reject visitor (admin only)
router.put('/:id/approve', [
  auth,
  body('status').isIn(['approved', 'rejected']).withMessage('Status must be approved or rejected')
], async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { status } = req.body;
  const { id } = req.params;

  try {
    const [result] = await db.query(
      'UPDATE visitors SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Visitor not found' });
    }

    const [visitors] = await db.query(`
      SELECT v.*, u.name as visiting_student_name
      FROM visitors v
      JOIN users u ON v.visiting_student = u.id
      WHERE v.id = ?
    `, [id]);

    res.json(visitors[0]);
  } catch (error) {
    console.error('Update visitor error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;