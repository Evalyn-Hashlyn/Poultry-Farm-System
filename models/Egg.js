const mongoose = require('mongoose');

const EggSchema = new mongoose.Schema({
    quantity: { type: Number, required: true },
    date: { type: Date, required: true },
    farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm' }
}, { timestamps: true });

module.exports = mongoose.model('Egg', EggSchema);