const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5
    },
    reviewText: {
        type: String,
        required: true
    },
    clientImage: {
        type: String,
        default: ''
    },
    clientName: {
        type: String,
        required: true
    },
    clientRole: {
        type: String, // e.g., "Product Manager, Nexus Dubai"
        default: 'Client'
    }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
