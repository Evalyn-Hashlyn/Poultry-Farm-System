const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({

    product: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    total: {
        type: Number
    },

    date: {
        type: Date,
        required: true
    },
    farm: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Farm'
    }
}, { timestamps: true });

module.exports = mongoose.model('Sale', saleSchema);