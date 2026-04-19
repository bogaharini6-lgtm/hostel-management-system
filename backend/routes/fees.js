const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get fees for a student
router.get('/:studentId', auth, async (req, res) => {
  const { studentId } = req.params;

  // Students can only view their own fees, admins can view any
  if (req.user.role !== 'admin' && req.user.id !== studentId) {
    return res.status(403).json({ error: 'Access denied' });
  }

  try {
    const [fees] = await db.query(
      'SELECT * FROM fees WHERE student_id = ? ORDER BY due_date DESC',
      [studentId]
    );
    res.json(fees);
  } catch (error) {
    console.error('Get fees error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Pay fee
router.post('/:feeId/pay', auth, async (req, res) => {
  const { feeId } = req.params;

  try {
    // Check if fee exists and belongs to user
    const [fees] = await db.query(
      'SELECT * FROM fees WHERE id = ? AND student_id = ?',
      [feeId, req.user.id]
    );

    if (fees.length === 0) {
      return res.status(404).json({ error: 'Fee not found' });
    }

    const fee = fees[0];
    if (fee.status === 'paid') {
      return res.status(400).json({ error: 'Fee already paid' });
    }

    // Update fee status
    await db.query(
      'UPDATE fees SET status = ?, paid_date = CURDATE() WHERE id = ?',
      ['paid', feeId]
    );

    const [updatedFee] = await db.query('SELECT * FROM fees WHERE id = ?', [feeId]);
    res.json(updatedFee[0]);
  } catch (error) {
    console.error('Pay fee error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create fee (admin only)
router.post('/', [
  auth,
  body('studentId').isUUID().withMessage('Valid student ID required'),
  body('amount').isFloat({ min: 0 }).withMessage('Valid amount required'),
  body('dueDate').isISO8601().withMessage('Valid due date required'),
  body('type').isIn(['rent', 'mess', 'maintenance', 'other']).withMessage('Valid type required')
], async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { studentId, month, amount, dueDate, type } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO fees (student_id, month, amount, due_date, type) VALUES (?, ?, ?, ?, ?)',
      [studentId, month || new Date().toLocaleString('default', { month: 'long', year: 'numeric' }), amount, dueDate, type]
    );

    const [fees] = await db.query('SELECT * FROM fees WHERE id = ?', [result.insertId]);
    res.status(201).json(fees[0]);
  } catch (error) {
    console.error('Create fee error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;