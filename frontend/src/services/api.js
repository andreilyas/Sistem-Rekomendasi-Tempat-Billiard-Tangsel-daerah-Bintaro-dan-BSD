import axios from 'axios';

// KEMBALI FOKUS KE LOCALHOST
const BASE_URL = 'http://localhost:5000/api';

export const getAllBilliards = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/billiard`);
        return response.data;
    } catch (error) {
        console.error("Gagal mengambil data:", error);
        return [];
    }
};

export const getKnnRecommendations = async (userPreferences) => {
    try {
        const response = await axios.post(`${BASE_URL}/recommend`, userPreferences);
        return response.data; 
    } catch (error) {
        console.error("Gagal mendapatkan rekomendasi:", error);
        return { success: false, message: "Server error backend", data: [] };
    }
};

export const getRecommendationsByAddress = async (address, harga, fasilitas) => {
    try {
        // PENTING: Tambahkan User-Agent agar OpenStreetMap tidak menolak request kita
        const reqConfig = { headers: { 'User-Agent': 'BilliardTangselApp/1.0' } };

        let geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address + " Tangerang Selatan")}`;
        let geoResponse = await axios.get(geoUrl, reqConfig);

        if (geoResponse.data.length === 0) {
            geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address + " Tangerang")}`;
            geoResponse = await axios.get(geoUrl, reqConfig);
        }

        if (geoResponse.data.length === 0) {
            geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
            geoResponse = await axios.get(geoUrl, reqConfig);
        }

        if (geoResponse.data.length === 0) {
            return { success: false, message: "Lokasi tidak ditemukan. Coba ketik alamat yang lebih spesifik." };
        }

        const { lat, lon } = geoResponse.data[0];

        // Pastikan budget dikonversi menjadi angka yang benar
        const userPreferences = {
            lat: parseFloat(lat),
            lng: parseFloat(lon),
            budget: harga ? parseFloat(harga) : 100000, 
            ratings: 4,
            fasilitas: fasilitas ? [fasilitas] : []
        };

        const knnResult = await getKnnRecommendations(userPreferences);
        return knnResult; 

    } catch (error) {
        // Console error yang lebih spesifik agar mudah dilacak di browser
        console.error("Detail Error Pencarian Lokasi:", error.response ? error.response.data : error.message);
        throw error;
    }
};