const express = require('express');
const router = express.Router();

// POST /api/export - mock export endpoint
router.post('/', (req, res) => {
  const { format, pattern_id, palette_id } = req.body;

  if (!format || !['pdf', 'svg'].includes(format.toLowerCase())) {
    return res.status(400).json({ error: 'Invalid format. Use pdf or svg.' });
  }

  // Simulate export processing
  setTimeout(() => {
    res.json({
      success: true,
      message: `Export as ${format.toUpperCase()} successful (mock)`,
      download_url: `/mock-exports/pattern_${pattern_id}_${palette_id}.${format}`,
      format: format.toUpperCase(),
      pattern_id,
      palette_id,
      timestamp: new Date().toISOString(),
    });
  }, 800);
});

module.exports = router;
