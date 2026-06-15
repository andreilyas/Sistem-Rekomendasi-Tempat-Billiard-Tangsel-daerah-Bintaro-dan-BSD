import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import axios from 'axios';
import 'aos/dist/aos.css';

// Gambar khusus untuk Slider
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

import { getAllBilliards } from '../services/api';
import MapView from '../components/MapView';
import ResultCard from '../components/ResultCard';
import Footer from '../components/Footer';
import ReviewModal from '../components/ReviewModal'; // Import Komponen Baru
import Facilities from '../components/Facilities';   // Import Komponen Baru

export default function LandingPage() {
    const [address, setAddress] = useState('');
    const [harga, setHarga] = useState('');
    const [fasilitas, setFasilitas] = useState('');
    const [filteredResults, setFilteredResults] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loading, setLoading] = useState(false);
    
    // State Modal
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [selectedBilliard, setSelectedBilliard] = useState(null);

    const slides = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13];

    // Pastikan IP Anda diupdate di sini juga
    const API_BASE_URL = 'http://localhost:5000/api'; 

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        AOS.init({ duration: 1000 });
        
        const fetchData = async () => {
            const data = await getAllBilliards();
            setFilteredResults(data);
        };
        fetchData();

        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 3000);

        return () => clearInterval(slideInterval);
    }, [slides.length]);

    const cariTerdekat = async () => {
        if (!address) return alert("Masukkan alamat atau nama tempat dulu!");
        setLoading(true);

        try {
            // Logika Geocoding Nominatim Anda tetap di sini...
            let geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address + " Tangerang Selatan")}`;
            let geoResponse = await axios.get(geoUrl);

            if (geoResponse.data.length === 0) {
                geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address + " Tangerang")}`;
                geoResponse = await axios.get(geoUrl);
            }

            if (geoResponse.data.length === 0) {
                geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
                geoResponse = await axios.get(geoUrl);
            }

            if (geoResponse.data.length === 0) {
                setLoading(false);
                return alert("Lokasi tidak ditemukan. Coba masukkan alamat yang lebih spesifik.");
            }

            const { lat, lon } = geoResponse.data[0];
            const response = await axios.post(`${API_BASE_URL}/recommend`, {
                lat: parseFloat(lat),
                lng: parseFloat(lon),
                budget: harga || 100000,
                ratings: 4,
                fasilitas: fasilitas ? [fasilitas] : []
            });

            if (response.data.success) {
                setFilteredResults(response.data.data);
                document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
            }
        } catch (error) {
            console.error("Gagal mencari lokasi:", error);
            alert("Terjadi kesalahan saat mencari lokasi.");
        } finally {
            setLoading(false);
        }
    };

    const openReview = (tempat) => {
        setSelectedBilliard(tempat);
        setShowReviewModal(true);
    };

    return (
        <>
            <nav>
                <div className="footer-logo">Billiard<span> Tangerang Selatan</span></div>
            </nav>

            <header id="home" className="hero-slider">
                {/* CSS slider tetap aman untuk menjaga aspect ratio */}
                <div className="slider-container">
                    {slides.map((imgSrc, index) => (
                        <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`} style={{ backgroundImage: `url(${imgSrc})` }}></div>
                    ))}
                </div>
                <div className="overlay"></div>
                
                <div className="header-content" data-aos="fade-up">
                    <h1>Temukan Tempat Billiard Terbaik di Tangerang Selatan</h1>
                    <div className="filter-box">
                        <input type="text" placeholder="Ketik lokasi..." value={address} onChange={(e) => setAddress(e.target.value)} />
                        <input type="number" placeholder="Budget Maksimal (Rp)" value={harga} onChange={(e) => setHarga(e.target.value)} />
                        <select value={fasilitas} onChange={(e) => setFasilitas(e.target.value)}>
                            <option value="">Semua Fasilitas</option>
                            <option value="AC">AC</option>
                            <option value="Wifi">Wifi</option>
                            <option value="Cafe">Cafe</option>
                        </select>
                        <button onClick={cariTerdekat}>{loading ? 'Mencari...' : 'Cari Terdekat'}</button>
                    </div>
                </div>
            </header>

            <main>
                <section id="results-section" className="facilities-section" data-aos="fade-up">
                    <div className="section-title">
                        <h2>Hasil Rekomendasi</h2>
                        <p>Ditemukan {filteredResults.length} tempat billiard <span style={{ color: '#00ffcc', fontWeight: 'bold' }}>yang sedang buka</span>.</p>
                    </div>

                    <MapView results={filteredResults} />

                    <div className="facilities-grid">
                        {filteredResults.length > 0 ? (
                            filteredResults.map((item, index) => (
                                <ResultCard key={index} item={item} onOpenReview={openReview} />
                            ))
                        ) : (
                            <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>Maaf, tempat tidak ditemukan.</p>
                        )}
                    </div>
                </section>

                {/* Komponen Statis Dipanggil */}
                <Facilities />
            </main>

            {/* Komponen Modal Dipanggil */}
            <ReviewModal 
                isOpen={showReviewModal} 
                onClose={() => setShowReviewModal(false)} 
                billiard={selectedBilliard} 
            />

            <Footer />
        </>
    );
}