const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

// GET /api/patterns — all patterns, optional ?community_id= and ?tag= filters
router.get('/', async (req, res) => {
  try {
    const { community_id, tag } = req.query;

    let query = 'SELECT * FROM patterns';
    const params = [];

    if (community_id && tag) {
      query += ' WHERE community_id = $1 AND $2 = ANY(tags)';
      params.push(community_id, tag);
    } else if (community_id) {
      query += ' WHERE community_id = $1';
      params.push(community_id);
    } else if (tag) {
      query += ' WHERE $1 = ANY(tags)';
      params.push(tag);
    }

    query += ' ORDER BY name';

    const { rows } = await pool.query(query, params);
    res.json({ data: rows, total: rows.length });
  } catch (err) {
    console.error('GET /api/patterns error:', err.message);
    res.status(500).json({ error: 'Failed to fetch patterns' });
  }
});

// GET /api/patterns/:id
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM patterns WHERE id = $1',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Pattern not found' });
    res.json({ data: rows[0] });
  } catch (err) {
    console.error('GET /api/patterns/:id error:', err.message);
    res.status(500).json({ error: 'Failed to fetch pattern' });
  }
});

module.exports = router;
