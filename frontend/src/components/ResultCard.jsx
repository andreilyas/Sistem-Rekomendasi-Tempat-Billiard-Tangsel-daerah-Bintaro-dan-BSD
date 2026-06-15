import React, { useMemo } from 'react';

// Import asset gambar
import img1 from '../assets/billiard1.jpeg';
import img2 from '../assets/billiard2.jpeg';
import img3 from '../assets/billiard3.jpeg';
import img4 from '../assets/billiard4.jpeg';
import img5 from '../assets/billiard5.jpeg';
import img6 from '../assets/billiard6.jpeg';
import img7 from '../assets/billiard7.jpeg';
import img8 from '../assets/billiard8.jpeg';
import img9 from '../assets/billiard9.jpeg';
import img10 from '../assets/billiard10.jpeg';
import img11 from '../assets/billiard11.jpeg';
import img12 from '../assets/billiard12.jpeg';
import img13 from '../assets/billiard13.jpeg';

const imageCollection = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13];

export default function ResultCard({ item, onOpenReview }) {
    
    // Pilih gambar acak hanya sekali saat komponen dimuat
    const randomImg = useMemo(() => {
        const randomIndex = Math.floor(Math.random() * imageCollection.length);
        return imageCollection[randomIndex];
    }, []);

    // Aksi untuk membuka Google Maps
    const handleNavigate = () => {
        const mapsUrl = item.google_maps_link 
            ? item.google_maps_link 
            : `https://www.google.com/maps/search/?api=1&query=$${encodeURIComponent(item.judul + " " + item.Lokasi)}`;
        window.open(mapsUrl, "_blank", "noopener,noreferrer");
    };

    // Aksi untuk membuka modal ulasan
    const handleReviewClick = (e) => {
        e.stopPropagation(); // Cegah event klik merambat ke parent (handleNavigate)
        onOpenReview(item);
    };

    // Kalkulasi persentase kecocokan (Match Rate)
    const matchRate = item.knnScore ? ((1 - item.knnScore) * 100).toFixed(0) : null;

    return (
        // Menggabungkan class bawaan Anda dengan efek hover yang baru
        <div className="facility-item result-card-interactive" data-aos="zoom-in" onClick={handleNavigate}>
            <div className="facility-image">
                <img src={randomImg} alt={item.judul} />
                
                {matchRate && <div className="match-badge">{matchRate}% Cocok</div>}
                
                <div className="facility-overlay">
                    <p>⭐ {item.ratings || 'N/A'}</p>
                    <p>💰 Rp {parseInt(item.budget || item['Harga'] || 0).toLocaleString('id-ID')}</p>
                </div>
            </div>
            
            <div className="facility-info center-content">
                <h3>{item.judul}</h3>
                
                <div className="location-wrapper">
                    <span>📍 {item.Lokasi || 'Tangerang Selatan'}</span>
                    {item.distanceKm && <span className="distance-tag">{item.distanceKm} km</span>}
                </div>
                
                <p className="working-hours">🕒 {item['Jam Buka'] || 'Jam tidak tersedia'}</p>
                
                <div className="action-buttons-wrapper">
                    <button className="btn-maps">Petunjuk Arah ↗</button>
                    <button className="btn-review" onClick={handleReviewClick}>
                        💬 Ulasan
                    </button>
                </div>
            </div>
        </div>
    );
}