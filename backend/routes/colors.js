const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

// POST /api/colors — get palette list with 2 AI-recommended marks
router.post('/', async (req, res) => {
  try {
    const { rows: palettes } = await pool.query('SELECT * FROM palettes');

    // Pick 2 random palettes to mark as AI recommended
    const shuffled = [...palettes].sort(() => Math.random() - 0.5);
    const recommended = new Set(shuffled.slice(0, 2).map(p => p.id));

    const result = palettes.map(p => ({
      ...p,
      ai_recommended: recommended.has(p.id),
    }));

    res.json({
      data: result,
      message: 'Color palettes retrieved (mock AI suggestions)',
    });
  } catch (err) {
    console.error('POST /api/colors error:', err.message);
    res.status(500).json({ error: 'Failed to fetch palettes' });
  }
});

// GET /api/colors
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM palettes ORDER BY name');
    res.json({ data: rows });
  } catch (err) {
    console.error('GET /api/colors error:', err.message);
    res.status(500).json({ error: 'Failed to fetch palettes' });
  }
});

module.exports = router;
