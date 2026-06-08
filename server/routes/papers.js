const express = require('express');
const router = express.Router();
const Paper = require('../models/Paper');
const auth = require('../middleware/auth');

router.post('/submit', auth, async (req, res) => {
  const { paperId, title, abstract, keywords, ipfsCid } = req.body;
  try {
    const paper = new Paper({
      paperId, title, abstract, keywords, ipfsCid,
      authorAddress: req.user.walletAddress
    });
    await paper.save();
    res.json({ message: 'Paper submitted', paper });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const papers = await Paper.find().sort({ createdAt: -1 });
    res.json(papers);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/:paperId', async (req, res) => {
  try {
    const paper = await Paper.findOne({ paperId: req.params.paperId });
    if (!paper) return res.status(404).json({ message: 'Not found' });
    res.json(paper);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
