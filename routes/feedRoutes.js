const express = require('express');
const router = express.Router();

const {
    getFeeds,
    addFeed
} = require('../controllers/feedController');

router.get('/', getFeeds);
router.post('/', addFeed);

module.exports = router;