const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

let billiardData = [];

// --- TAMBAHKAN LOGIKA HAVERSINE ---

/**
 * Mengubah derajat ke radian
 */
const toRad = (value) => (value * Math.PI) / 180;

/**
 * Menghitung jarak antara dua koordinat (KM)
 */
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Jari-jari Bumi dalam KM
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon1 - lon1); // Typo protection: dLon = lon2 - lon1
    const dLonActual = toRad(lon2 - lon1);

    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * 
        Math.sin(dLonActual / 2) * Math.sin(dLonActual / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Mengembalikan jarak dalam satuan KM
};

// --- LOGIKA DATA SERVICE ---

const loadDataset = () => {
    return new Promise((resolve, reject) => { 
        const filePath = path.join(__dirname, '../../data/dataset_billiard.csv');

        // Reset data agar tidak double saat reload
        billiardData = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                // Pastikan koordinat di CSV diubah menjadi angka (float)
                // Asumsi di CSV ada kolom 'latitude' dan 'longitude'
                const formattedRow = {
                    ...row,
                    latitude: parseFloat(row.latitude),
                    longitude: parseFloat(row.longitude),
                    budget: parseInt(row.budget)
                };
                billiardData.push(formattedRow);
            })
            .on('end', () => {
                console.log('✅ Dataset Billiard berhasil dimuat');
                resolve(billiardData);
            })
            .on('error', (error) => {
                reject(error);
            });
    });
};

const getBilliardData = () => {
    return billiardData;
};

// Ekspor fungsi calculateDistance agar bisa dipakai di Controller KNN nanti
module.exports = { loadDataset, getBilliardData, calculateDistance };