const Mortality = require('../models/mortality');

// GET ALL
const getMortality = async (req, res) => {

    try {

        const mortality = await Mortality.find({
            farm: req.user?.farm
        }).sort({ createdAt: -1 });

        res.json(mortality);

    } catch (err) {

        console.error('GET MORTALITY ERROR:', err);

        res.status(500).json({
            message: err.message
        });

    }

};

// ADD
const addMortality = async (req, res) => {

    try {

        const { count, cause } = req.body;

        // VALIDATION
        if (!count || !cause) {

            return res.status(400).json({
                message: 'Count and cause are required'
            });

        }

        const mortality = new Mortality({

            count: parseInt(count),

            cause,

            date: req.body.date || new Date(),

            farm: req.user?.farm

        });

        const newMortality = await mortality.save();

        // SOCKET.IO
        const io = req.app.get('io');

        if (io) {

            io.emit('farm-update', {
                type: 'mortality-added',
                data: newMortality
            });

        }

        res.status(201).json(newMortality);

    } catch (err) {

        console.error('ADD MORTALITY ERROR:', err);

        res.status(400).json({
            message: err.message
        });

    }

};

module.exports = {
    getMortality,
    addMortality
};