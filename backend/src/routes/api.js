const express = require('express'); // Mengimpor framework Express
const router = express.Router(); // Membuat instance Router khusus untuk mengatur daftar jalur URL (endpoint)

// Mengimpor controller yang berisi logika balasan (response)
const billiardController = require('../controllers/billiardController');

// Jika ada request HTTP GET ke URL root ('/'), jalankan fungsi getHome di controller
router.get('/', billiardController.getHome);

// Jika ada request HTTP GET ke URL ('/api/billiard'), jalankan fungsi getAllBilliardData di controller
router.get('/billiard', billiardController.getAllBilliardData);

// Menggunakan POST karena kita akan mengirim data/payload yang cukup banyak dari frontend
router.post('/recommend', billiardController.getRecommendations);

// Endpoint untuk menambahkan ulasan baru dari user
router.post('/review', billiardController.addReview);

// Endpoint untuk mengambil ulasan berdasarkan judul billiard
router.get('/review/:judul', billiardController.getReviewsByBilliard);

// Mengekspor router agar bisa disambungkan ke aplikasi utama di server.js
module.exports = router;