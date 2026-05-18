const Bird = require('../models/Bird');

exports.getBirds = async (req, res) => {

    try {

        const birds = await Bird.find();

        res.json(birds);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.addBird = async (req, res) => {

    try {

        const bird = new Bird({
            breed: req.body.breed,
            age: Number(req.body.age || 0),
            healthStatus: req.body.healthStatus,
            count: Number(req.body.count || 0)
        });

        const saved = await bird.save();

        // SAFE SOCKET EMIT
        const io = req.app.get('io');

        if (io) {

            io.emit('farm-update', {
                type: 'bird-added',
                data: saved
            });

        }

        res.status(201).json(saved);

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

};