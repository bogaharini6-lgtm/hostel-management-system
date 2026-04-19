const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all polls
router.get('/', async (req, res) => {
  try {
    const [polls] = await db.query('SELECT * FROM polls ORDER BY created_at DESC');
    res.json(polls);
  } catch (error) {
    console.error('Get polls error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Vote on poll
router.post('/:id/vote', [
  auth,
  body('optionId').isUUID().withMessage('Valid option ID required')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;
  const { optionId } = req.body;

  try {
    // Check if poll exists and is still active
    const [polls] = await db.query(
      'SELECT * FROM polls WHERE id = ? AND ends_at > NOW()',
      [id]
    );

    if (polls.length === 0) {
      return res.status(400).json({ error: 'Poll not found or expired' });
    }

    const poll = polls[0];
    const options = JSON.parse(poll.options);

    // Check if option exists
    const option = options.find(opt => opt.id === optionId);
    if (!option) {
      return res.status(400).json({ error: 'Invalid option' });
    }

    // Check if user already voted
    const [existingVotes] = await db.query(
      'SELECT id FROM poll_votes WHERE poll_id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (existingVotes.length > 0) {
      return res.status(400).json({ error: 'Already voted' });
    }

    // Record vote
    await db.query(
      'INSERT INTO poll_votes (poll_id, user_id, option_id) VALUES (?, ?, ?)',
      [id, req.user.id, optionId]
    );

    // Update vote count
    option.votes += 1;
    await db.query(
      'UPDATE polls SET options = ?, total_votes = total_votes + 1 WHERE id = ?',
      [JSON.stringify(options), id]
    );

    res.json({ message: 'Vote recorded successfully' });
  } catch (error) {
    console.error('Vote poll error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create poll (admin only)
router.post('/', [
  auth,
  body('question').trim().isLength({ min: 5 }).withMessage('Question must be at least 5 characters'),
  body('options').isArray({ min: 2 }).withMessage('At least 2 options required'),
  body('endsAt').isISO8601().withMessage('Valid end date required')
], async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { question, options, endsAt } = req.body;

  try {
    // Format options with IDs and initial votes
    const formattedOptions = options.map(opt => ({
      id: require('crypto').randomUUID(),
      text: opt,
      votes: 0
    }));

    const [result] = await db.query(
      'INSERT INTO polls (question, options, ends_at) VALUES (?, ?, ?)',
      [question, JSON.stringify(formattedOptions), endsAt]
    );

    const [polls] = await db.query('SELECT * FROM polls WHERE id = ?', [result.insertId]);
    res.status(201).json(polls[0]);
  } catch (error) {
    console.error('Create poll error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;