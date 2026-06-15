const express = require('express'); // Mengimpor Express untuk kerangka web server
const mongoose = require('mongoose'); // Mengimpor Mongoose untuk persiapan database MongoDB
const cors = require('cors'); // Mengimpor CORS agar frontend (React) diizinkan mengambil API
require('dotenv').config(); // Memuat variabel environment dari file .env (seperti nomor PORT)

// Mengimpor fungsi loadDataset dari folder services
const { loadDataset } = require('./src/services/dataService');
// Mengimpor router yang sudah kita atur jalurnya
const apiRoutes = require('./src/routes/api');

const app = express(); // Membuat aplikasi utama (instance) dari Express
const PORT = process.env.PORT || 5000; // Menentukan port dari file .env, atau otomatis gunakan 5000

// --- Middleware ---
app.use(cors()); // Mengaktifkan middleware CORS
app.use(express.json()); // Mengaktifkan middleware agar server bisa membaca payload JSON dari request body

// Koneksi MongoDB (Tetap biarkan seperti kode Anda untuk persiapan fase database)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/billiard_db')
  .then(() => console.log('✅ MongoDB Terhubung!'))
  .catch(err => console.error('❌ Gagal Konek Database:', err));

// --- Penggunaan Routes ---
// Memberitahu Express untuk menggunakan rute yang ada di dalam file api.js
app.use('/api', apiRoutes);

// --- Menjalankan Server ---
// Jalankan fungsi loadDataset terlebih dahulu secara asinkron
loadDataset()
  .then(() => {
      // Jika CSV sukses dimuat, baru perintahkan Express untuk mulai mendengarkan (listen) di PORT tersebut
      app.listen(PORT, () => {
          console.log(`🚀 Server berjalan di http://localhost:${PORT}`); // Cetak log server berhasil menyala
      });
  })
  .catch((err) => {
      // Jika terjadi error saat membaca CSV (misal typo nama file), hentikan dan cetak errornya
      console.error('❌ Server gagal berjalan karena error memuat CSV:', err);
  });