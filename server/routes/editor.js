const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.post('/assign-reviewer', auth, async (req, res) => { res.json({ message: 'Assign reviewer' }); });
router.post('/update-stage', auth, async (req, res) => { res.json({ message: 'Update stage' }); });
router.post('/issue-decision', auth, async (req, res) => { res.json({ message: 'Issue decision' }); });

module.exports = router;
