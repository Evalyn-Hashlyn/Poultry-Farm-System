const mongoose = require('mongoose');

const feedSchema = new mongoose.Schema({

    type: String,
    quantity: Number,
    threshold: Number,
    date: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Feed', feedSchema);