const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

// GET /api/communities
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM communities ORDER BY name');
    res.json({ data: rows, total: rows.length });
  } catch (err) {
    console.error('GET /api/communities error:', err.message);
    res.status(500).json({ error: 'Failed to fetch communities' });
  }
});

// GET /api/communities/:id
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM communities WHERE id = $1',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Community not found' });
    res.json({ data: rows[0] });
  } catch (err) {
    console.error('GET /api/communities/:id error:', err.message);
    res.status(500).json({ error: 'Failed to fetch community' });
  }
});

module.exports = router;
