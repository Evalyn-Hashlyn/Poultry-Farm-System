const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getBirds, addBird } = require('../controllers/birdController');

router.get('/', auth(), getBirds);

router.post('/', auth(['admin','manager']), addBird);
module.exports = router;