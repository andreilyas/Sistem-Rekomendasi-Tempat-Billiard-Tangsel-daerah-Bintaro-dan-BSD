// Mengimpor service data agar kita bisa mengambil data yang sudah dibaca dari CSV
const dataService = require('../services/dataService');
const knnService = require('../services/knnService');
const Review = require('../models/Review');

// Controller untuk menangani request ke halaman utama ('/')
const getHome = (req, res) => {
    res.send('Server Billiard Tangsel Siap Berjalan!');
};

// Controller untuk menangani request API ambil data billiard ('/api/billiard')
const getAllBilliardData = (req, res) => {
    const data = dataService.getBilliardData();
    res.json(data);
};

// --- CONTROLLER YANG DIPERBARUI ---
const getRecommendations = (req, res) => {
    try {
        // 1. Ambil data spesifik dari body request yang dikirim LandingPage.jsx
        const { lat, lng, budget, fasilitas, ratings } = req.body; 
        
        // 2. Ambil semua data CSV dari memori
        const allData = dataService.getBilliardData();

        // 3. Validasi: Titik lokasi sangat krusial untuk Haversine
        if (!lat || !lng) {
            return res.status(400).json({ 
                success: false, 
                message: "Titik lokasi (lat, lng) wajib diisi untuk menghitung jarak!" 
            });
        }

        // 4. Susun objek preferensi user dengan tipe data yang benar (Parsing)
        // Kita berikan nilai default jika user tidak mengisi form tertentu
        const userPreferences = {
            lat: parseFloat(lat),
            lng: parseFloat(lng),
            budget: parseFloat(budget) || 100000, // Default 100rb jika kosong
            fasilitas: fasilitas || [],            // Pastikan formatnya array
            ratings: parseFloat(ratings) || 4      // Default rating 4 jika kosong
        };

        // 5. Panggil fungsi KNN yang baru.
        // Kita masukkan angka 4 karena Mas Andre ingin 4 rekomendasi terbaik.
        const recommendations = knnService.getKNearestNeighbors(userPreferences, allData, 4);

        // 6. Kembalikan hasilnya ke Frontend
        res.status(200).json({
            success: true,
            data: recommendations
        });

    } catch (error) {
        console.error("Terjadi error pada perhitungan KNN:", error);
        res.status(500).json({ 
            success: false, 
            message: "Terjadi kesalahan sistem saat memproses rekomendasi." 
        });
    }
};

// Fungsi untuk menyimpan ulasan baru dari user
const addReview = async (req, res) => {
    try {
        const { billiard_judul, nama_user, rating, komentar } = req.body;

        const ulasanBaru = new Review({
            billiard_judul,
            nama_user,
            rating,
            komentar
        });

        await ulasanBaru.save();
        res.status(201).json({ 
            success: true, 
            message: "Ulasan berhasil disimpan ke database!" 
        });
    } catch (error) {
        console.error("Gagal menyimpan ulasan:", error);
        res.status(500).json({ 
            success: false, 
            message: "Terjadi kesalahan saat mengirim ulasan." 
        });
    }
};

// Fungsi untuk mengambil semua ulasan berdasarkan judul tempat billiard
const getReviewsByBilliard = async (req, res) => {
    try {
        const { judul } = req.params;
        
        // Mencari ulasan yang judulnya cocok, diurutkan dari yang terbaru
        const ulasan = await Review.find({ billiard_judul: judul }).sort({ createdAt: -1 });
        
        res.status(200).json({ 
            success: true, 
            data: ulasan 
        });
    } catch (error) {
        console.error("Gagal mengambil ulasan:", error);
        res.status(500).json({ 
            success: false, 
            message: "Gagal memuat daftar ulasan." 
        });
    }
};



// Pastikan semua fungsi diekspor
module.exports = { 
    getHome, 
    getAllBilliardData, 
    getRecommendations, 
    addReview, 
    getReviewsByBilliard 
};