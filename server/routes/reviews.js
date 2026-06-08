const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Review = require('../models/Review');

router.post('/submit', auth, async (req, res) => {
  res.json({ message: 'Review submit' });
});

router.get('/paper/:paperId', async (req, res) => {
  res.json({ message: 'Get reviews' });
});

module.exports = router;
