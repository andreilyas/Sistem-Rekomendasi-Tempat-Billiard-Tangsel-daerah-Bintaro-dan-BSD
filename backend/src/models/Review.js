const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    // Judul harus sama dengan kolom 'judul' di CSV untuk relasi data
    billiard_judul: { 
        type: String, 
        required: true 
    }, 
    nama_user: { 
        type: String, 
        default: 'Anonim' 
    },
    rating: { 
        type: Number, 
        required: true, 
        min: 1, 
        max: 5 
    },
    komentar: { 
        type: String, 
        required: true 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Review', reviewSchema);