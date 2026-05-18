const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const { getEggs, addEgg } = require('../controllers/eggController.js');

router.get('/', auth(), getEggs);
router.post('/', auth(['admin','manager']), addEgg);

module.exports = router;