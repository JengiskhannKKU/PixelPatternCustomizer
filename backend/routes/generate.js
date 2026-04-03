const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

// POST /api/generate — mock AI pattern generation backed by real DB
router.post('/', async (req, res) => {
  try {
    const { prompt, communities: selectedCommunities } = req.body;

    // Fetch patterns filtered by selected communities
    let patternRows;
    if (selectedCommunities?.length) {
      const { rows } = await pool.query(
        'SELECT * FROM patterns WHERE community_id = ANY($1)',
        [selectedCommunities]
      );
      patternRows = rows;
    } else {
      const { rows } = await pool.query('SELECT * FROM patterns');
      patternRows = rows;
    }

    if (!patternRows.length) {
      return res.status(404).json({ error: 'No patterns found for the given communities' });
    }

    // Pick a random base pattern
    const base = patternRows[Math.floor(Math.random() * patternRows.length)];

    // Fetch 2 random AI-suggested palettes
    const { rows: palettes } = await pool.query(
      'SELECT * FROM palettes ORDER BY RANDOM() LIMIT 2'
    );

    res.json({
      data: {
        ...base,
        id: `gen_${Date.now()}`,
        name: prompt
          ? `ลาย "${prompt}"`
          : `ลาย Mix จาก ${selectedCommunities?.length ?? 'ทุก'} ชุมชน`,
        generated: true,
        prompt: prompt || '',
        suggestedPalettes: palettes,
      },
      message: 'Pattern generated successfully (mock)',
    });
  } catch (err) {
    console.error('POST /api/generate error:', err.message);
    res.status(500).json({ error: 'Failed to generate pattern' });
  }
});

module.exports = router;
