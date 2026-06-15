// Fungsi 1: Menghitung Jarak Lokasi Asli (Formula Haversine)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; 
    const dLat = (lat2 - lat1) * (Math.PI / 180); 
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2); 
        
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
    const distance = R * c; 
    
    return distance;
};

// Fungsi 2: Menghitung Skor Kemiripan (Sudah dilengkapi pengaman Anti-Error)
const calculateSimilarityScore = (userPref, place) => {
    const weightLocation = 0.40;  
    const weightBudget = 0.40;    
    const weightFacilities = 0.10;
    const weightRating = 0.10;    

    // --- 1. NORMALISASI LOKASI ---
    const distanceKm = calculateDistance(
        parseFloat(userPref.lat), parseFloat(userPref.lng),
        parseFloat(place.lat), parseFloat(place.lng)
    );
    const scoreLocation = Math.min(distanceKm / 20, 1) || 1; 

    // --- 2. NORMALISASI BUDGET ---
    const budgetUser = parseFloat(userPref.budget) || 100000;
    const hargaCSV = place.harga || place['Harga'] || place['Harga / Jam'] || place.budget || 0; 
    const budgetPlace = parseFloat(hargaCSV) || 0;
    
    const diffBudget = Math.abs(budgetUser - budgetPlace);
    const scoreBudget = Math.min(diffBudget / 50000, 1) || 1;

    // --- 3. NORMALISASI FASILITAS ---
    const fasilitasCSV = place.fasilitas || place['Fasilitas'] || '';
    let placeFacilities = fasilitasCSV ? fasilitasCSV.toString().split(',').map(f => f.trim().toLowerCase()) : [];
    
    if (place.AC && place.AC.toString().trim().toLowerCase() === 'ya') placeFacilities.push('ac');
    if (place.WiFi && place.WiFi.toString().trim().toLowerCase() === 'ya') placeFacilities.push('wifi');

    const userFacilities = userPref.fasilitas ? userPref.fasilitas.map(f => f.toLowerCase()) : [];
    const matchedFacilities = userFacilities.filter(f => placeFacilities.includes(f)).length;
    const scoreFacilities = userFacilities.length > 0
        ? 1 - (matchedFacilities / userFacilities.length)
        : 0;

    // --- 4. NORMALISASI RATINGS ---
    const ratingUser = parseFloat(userPref.ratings) || 4;
    const ratingCSV = place.ratings || place['Rating'] || place.rating || 0;
    const ratingPlace = parseFloat(ratingCSV) || 0;
    
    const scoreRating = Math.abs(ratingUser - ratingPlace) / 5 || 1;

    // --- 5. PERHITUNGAN TOTAL SKOR ---
    const totalScore = 
        (scoreLocation * weightLocation) +
        (scoreBudget * weightBudget) +
        (scoreFacilities * weightFacilities) +
        (scoreRating * weightRating);

    return { distanceKm: isNaN(distanceKm) ? 0 : distanceKm, totalScore: isNaN(totalScore) ? 1 : totalScore };
};

// Fungsi 3: Menjalankan Algoritma KNN
const getKNearestNeighbors = (userPref, allData, k = 4) => { 

    // 1. Hitung skor untuk semua tempat
    const scoredData = allData.map(place => {
        const { distanceKm, totalScore } = calculateSimilarityScore(userPref, place);
        return {
            ...place,
            distanceKm: distanceKm.toFixed(2), 
            knnScore: totalScore 
        };
    });

    // 2. Urutkan berdasarkan total skor terkecil (paling cocok)
    scoredData.sort((a, b) => a.knnScore - b.knnScore);

    // 3. Ambil sebanyak nilai K (4 rekomendasi terbaik)
    return scoredData.slice(0, k);
};

module.exports = { getKNearestNeighbors };