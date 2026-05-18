const Feed = require('../models/Feed');

const getFeeds = async (req, res) => {

    try {

        const feeds = await Feed.find().sort({ createdAt: -1 });

        res.json(feeds);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: err.message
        });

    }

};

const addFeed = async (req, res) => {

    try {

        const { type, quantity, threshold } = req.body;

        const feed = new Feed({

            type,

            quantity: Number(quantity || 0),

            threshold: Number(threshold || 0),

            date: req.body.date || new Date(),

            farm: req.user?.farm

        });

        const newFeed = await feed.save();

        // SOCKET.IO UPDATE
        const io = req.app.get('io');

        if (io) {

            io.emit('farm-update', {
                type: 'feed-added',
                data: newFeed
            });

        }

        res.status(201).json(newFeed);

    } catch (err) {

        console.error(err);

        res.status(400).json({
            message: err.message
        });

    }

};

module.exports = {
    getFeeds,
    addFeed
};