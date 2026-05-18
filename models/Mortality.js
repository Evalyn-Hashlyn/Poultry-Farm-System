const mongoose = require('mongoose');
const MortalitySchema = new mongoose.Schema({
    count: { type: Number, required: true },
    cause: { type: String, required: true },
    date: { type: Date, required: true },
    farm: { type: mongoose.Schema.Types.ObjectId, ref: 'Farm' }
}, { timestamps: true });

module.exports = mongoose.model('Mortality', MortalitySchema);