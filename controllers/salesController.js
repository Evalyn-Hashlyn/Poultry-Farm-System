const Sale = require('../models/Sale');

exports.getSales = async (req, res) => {

    try {

        const sales = await Sale.find();

        res.json(sales);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.addSale = async (req, res) => {

    try {

        const sale = new Sale({

            product: req.body.product,

            quantity: Number(req.body.quantity || 0),

            price: Number(req.body.price || 0),

            total:
                Number(req.body.quantity || 0)
                *
                Number(req.body.price || 0),

            date: req.body.date

        });

        const saved = await sale.save();

        const io = req.app.get('io');

        if (io) {

            io.emit('farm-update', {
                type: 'sale-added',
                data: saved
            });

        }

        res.status(201).json(saved);

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

};``