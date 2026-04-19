const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get gate passes
router.get('/', auth, async (req, res) => {
  try {
    let query;
    let params;

    if (req.user.role === 'admin') {
      query = `
        SELECT gp.*, u.name as student_name
        FROM gate_passes gp
        JOIN users u ON gp.student_id = u.id
        ORDER BY gp.created_at DESC
      `;
      params = [];
    } else {
      query = 'SELECT * FROM gate_passes WHERE student_id = ? ORDER BY created_at DESC';
      params = [req.user.id];
    }

    const [gatePasses] = await db.query(query, params);
    res.json(gatePasses);
  } catch (error) {
    console.error('Get gate passes error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create gate pass
router.post('/', [
  auth,
  body('outTime').isISO8601().withMessage('Valid out time required'),
  body('expectedReturnTime').isISO8601().withMessage('Valid expected return time required'),
  body('reason').trim().isLength({ min: 5 }).withMessage('Reason must be at least 5 characters')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { outTime, expectedReturnTime, reason } = req.body;

  try {
    // Generate QR code
    const qrCode = 'GP-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    const [result] = await db.query(
      'INSERT INTO gate_passes (student_id, out_time, expected_return_time, reason, qr_code) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, outTime, expectedReturnTime, reason, qrCode]
    );

    const [gatePasses] = await db.query(
      'SELECT gp.*, u.name as student_name FROM gate_passes gp JOIN users u ON gp.student_id = u.id WHERE gp.id = ?',
      [result.insertId]
    );

    res.status(201).json(gatePasses[0]);
  } catch (error) {
    console.error('Create gate pass error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update gate pass (admin only)
router.put('/:id', [
  auth,
  body('status').optional().isIn(['active', 'completed', 'expired']).withMessage('Invalid status'),
  body('actualReturnTime').optional().isISO8601().withMessage('Valid actual return time required')
], async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { status, actualReturnTime } = req.body;
  const { id } = req.params;

  try {
    let query = 'UPDATE gate_passes SET ';
    let params = [];
    let updates = [];

    if (status) {
      updates.push('status = ?');
      params.push(status);
    }

    if (actualReturnTime) {
      updates.push('actual_return_time = ?');
      params.push(actualReturnTime);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No valid updates provided' });
    }

    query += updates.join(', ') + ' WHERE id = ?';
    params.push(id);

    const [result] = await db.query(query, params);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Gate pass not found' });
    }

    const [gatePasses] = await db.query(
      'SELECT gp.*, u.name as student_name FROM gate_passes gp JOIN users u ON gp.student_id = u.id WHERE gp.id = ?',
      [id]
    );

    res.json(gatePasses[0]);
  } catch (error) {
    console.error('Update gate pass error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;