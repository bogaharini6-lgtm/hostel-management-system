const express = require('express');
const db = require('../config/database');
const auth = require('../middleware/auth');

const router = express.Router();

// Get laundry slots
router.get('/slots', auth, async (req, res) => {
  try {
    const [slots] = await db.query(`
      SELECT ls.*, u.name as booked_by_name
      FROM laundry_slots ls
      LEFT JOIN users u ON ls.booked_by = u.id
      WHERE ls.date >= CURDATE()
      ORDER BY ls.date, ls.time
    `);
    res.json(slots);
  } catch (error) {
    console.error('Get laundry slots error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Book laundry slot
router.post('/book', auth, async (req, res) => {
  const { slotId } = req.body;

  if (!slotId) {
    return res.status(400).json({ error: 'Slot ID is required' });
  }

  try {
    // Check if slot exists and is available
    const [slots] = await db.query(
      'SELECT * FROM laundry_slots WHERE id = ? AND available = TRUE',
      [slotId]
    );

    if (slots.length === 0) {
      return res.status(400).json({ error: 'Slot not available' });
    }

    // Book the slot
    await db.query(
      'UPDATE laundry_slots SET available = FALSE, booked_by = ? WHERE id = ?',
      [req.user.id, slotId]
    );

    const [updatedSlot] = await db.query(`
      SELECT ls.*, u.name as booked_by_name
      FROM laundry_slots ls
      LEFT JOIN users u ON ls.booked_by = u.id
      WHERE ls.id = ?
    `, [slotId]);

    res.json(updatedSlot[0]);
  } catch (error) {
    console.error('Book laundry slot error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Cancel booking
router.post('/cancel', auth, async (req, res) => {
  const { slotId } = req.body;

  if (!slotId) {
    return res.status(400).json({ error: 'Slot ID is required' });
  }

  try {
    // Check if slot is booked by this user
    const [result] = await db.query(
      'UPDATE laundry_slots SET available = TRUE, booked_by = NULL WHERE id = ? AND booked_by = ?',
      [slotId, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Booking not found or not owned by user' });
    }

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel laundry booking error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;