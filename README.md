# 🎱 Sistem Rekomendasi Tempat Billiard Tangerang Selatan

Sebuah platform web full-stack yang dirancang untuk membantu pengguna menemukan dan mendapatkan rekomendasi tempat billiard terbaik di kawasan Tangerang Selatan, khususnya di daerah Bintaro dan BSD.

---

## 🚀 Fitur Utama
* **Rekomendasi Berbasis Data**: Menampilkan rekomendasi tempat billiard lokal terbaik berdasarkan dataset CSV yang telah diintegrasikan.
* **Peta Interaktif**: Integrasi peta menggunakan Leaflet untuk memudahkan pengguna melihat lokasi fisik venue secara real-time.
* **Arsitektur Full-Stack**: Pemisahan yang rapi antara backend untuk pemrosesan data dan frontend untuk antarmuka pengguna yang responsif.

---

## 🛠️ Arsitektur & Teknologi

Proyek ini dibangun menggunakan stack teknologi modern:

### Frontend
* **React.js**: Library utama untuk membangun antarmuka pengguna yang interaktif.
* **Leaflet**: Untuk integrasi dan visualisasi peta lokasi billiard.

### Backend
* **Node.js & Express**: Sebagai server utama untuk menangani API dan request dari frontend.
* **csv-parser**: Library backend untuk membaca dan mengurai dataset tempat billiard langsung dari file CSV.

---

## 📂 Struktur Folder Proyek

```text
billiard_tangsel/
├── backend/          # Server Node.js, API, dan dataset CSV
├── frontend/         # Aplikasi React.js (UI & Map)
└── README.md         # Dokumentasi proyek
├── frontend/         # Aplikasi React.js (UI & Map)
├── .gitignore        # Berkas untuk mengabaikan node_modules
└── README.md         # Dokumentasi proyek
