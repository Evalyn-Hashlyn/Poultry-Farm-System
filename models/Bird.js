const { default: mongoose } = require("mongoose")

// const mongoose = require('mongoose');

const BirdSchema = new mongoose.Schema({
    breed: { type: String, required: true },
    age: { type: Number, required: true },
    healthStatus: { type: String, default: 'healthy' },
    count: { type: Number, required: true },
    farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm' }
}, { timestamps: true });

module.exports = mongoose.model('Bird', BirdSchema);