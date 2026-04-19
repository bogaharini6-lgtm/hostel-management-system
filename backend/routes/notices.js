const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all notices
router.get('/', async (req, res) => {
  try {
    const [notices] = await db.query(`
      SELECT n.*, u.name as author_name
      FROM notices n
      JOIN users u ON n.author = u.id
      ORDER BY n.created_at DESC
    `);
    res.json(notices);
  } catch (error) {
    console.error('Get notices error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create notice (admin only)
router.post('/', [
  auth,
  body('title').trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('content').trim().isLength({ min: 10 }).withMessage('Content must be at least 10 characters'),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority')
], async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, content, priority = 'medium' } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO notices (title, content, priority, author) VALUES (?, ?, ?, ?)',
      [title, content, priority, req.user.id]
    );

    const [notices] = await db.query(`
      SELECT n.*, u.name as author_name
      FROM notices n
      JOIN users u ON n.author = u.id
      WHERE n.id = ?
    `, [result.insertId]);

    res.status(201).json(notices[0]);
  } catch (error) {
    console.error('Create notice error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;