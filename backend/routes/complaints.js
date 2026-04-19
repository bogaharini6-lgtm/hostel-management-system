const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all complaints (admin) or user's complaints (student)
router.get('/', auth, async (req, res) => {
  try {
    let query;
    let params;

    if (req.user.role === 'admin') {
      query = `
        SELECT c.*, u.name as student_name
        FROM complaints c
        JOIN users u ON c.student_id = u.id
        ORDER BY c.created_at DESC
      `;
      params = [];
    } else {
      query = 'SELECT * FROM complaints WHERE student_id = ? ORDER BY created_at DESC';
      params = [req.user.id];
    }

    const [complaints] = await db.query(query, params);
    res.json(complaints);
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create complaint
router.post('/', [
  auth,
  body('title').trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('category').trim().isLength({ min: 2 }).withMessage('Category is required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, category } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO complaints (title, description, category, student_id) VALUES (?, ?, ?, ?)',
      [title, description, category, req.user.id]
    );

    const [complaints] = await db.query(
      'SELECT c.*, u.name as student_name FROM complaints c JOIN users u ON c.student_id = u.id WHERE c.id = ?',
      [result.insertId]
    );

    res.status(201).json(complaints[0]);
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update complaint (admin only)
router.put('/:id', [
  auth,
  body('status').optional().isIn(['pending', 'in-progress', 'resolved']).withMessage('Invalid status')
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
      'UPDATE complaints SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    const [complaints] = await db.query(
      'SELECT c.*, u.name as student_name FROM complaints c JOIN users u ON c.student_id = u.id WHERE c.id = ?',
      [id]
    );

    res.json(complaints[0]);
  } catch (error) {
    console.error('Update complaint error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete complaint (admin only)
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM complaints WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    res.json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    console.error('Delete complaint error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;