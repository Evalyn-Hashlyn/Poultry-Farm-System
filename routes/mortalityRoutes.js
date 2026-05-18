const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getMortality, addMortality } = require('../controllers/mortalityController');

router.get('/', auth(), getMortality);
router.post('/', auth(['admin','manager']), addMortality);

module.exports = router;