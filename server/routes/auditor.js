const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/access-logs', auth, async (req, res) => { res.json({ message: 'Access logs' }); });
router.get('/bac-alerts', auth, async (req, res) => { res.json({ message: 'BAC alerts' }); });
router.get('/statistics', auth, async (req, res) => { res.json({ message: 'Stats' }); });

module.exports = router;
