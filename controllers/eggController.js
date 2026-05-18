const Egg = require('../models/Egg');

exports.getEggs = async (req, res) => {

    try {

        const eggs = await Egg.find();

        res.json(eggs);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.addEgg = async (req, res) => {

    try {

        const Egg = require('../models/Egg');

        const egg = new Egg(req.body);
        const saved = await egg.save();

        req.app.get('io').emit('farm-update', {
            type: 'egg-added',
            data: saved
        });

        res.status(201).json(saved);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};