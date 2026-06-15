import React from 'react';
import img1 from '../assets/billiard1.jpeg';
import img2 from '../assets/billiard2.jpeg';
import img3 from '../assets/billiard3.jpeg';
import img4 from '../assets/billiard4.jpeg';

export default function Facilities() {
    return (
        <section id="fasilitas-section" className="facilities-section" data-aos="fade-up">
            <div className="section-title">
                <h2>Fasilitas Standar Internasional</h2>
                <p>Nikmati pengalaman bermain billiard terbaik dengan fasilitas premium kami.</p>
            </div>
            
            <div className="facilities-grid">
                <div className="facility-item">
                    <div className="facility-image">
                        <img src={img1} alt="AC & Ruangan Nyaman" />
                        <div className="facility-overlay">
                            <p>Ruangan sejuk dengan AC sentral agar permainan tetap fokus.</p>
                        </div>
                    </div>
                    <h3>Full AC & No Smoking Area</h3>
                </div>

                <div className="facility-item">
                    <div className="facility-image">
                        <img src={img2} alt="Meja Pro" />
                        <div className="facility-overlay">
                            <p>Meja standar turnamen internasional (Laken & Slate berkualitas).</p>
                        </div>
                    </div>
                    <h3>Premium Billiard Tables</h3>
                </div>

                <div className="facility-item">
                    <div className="facility-image">
                        <img src={img3} alt="Cafe & Lounge" />
                        <div className="facility-overlay">
                            <p>Pesan makanan dan minuman tanpa harus meninggalkan area bermain.</p>
                        </div>
                    </div>
                    <h3>Cafe & Lounge</h3>
                </div>

                <div className="facility-item">
                    <div className="facility-image">
                        <img src={img4} alt="Free Wifi" />
                        <div className="facility-overlay">
                            <p>Koneksi internet cepat untuk update skor atau live streaming.</p>
                        </div>
                    </div>
                    <h3>High Speed Wi-Fi</h3>
                </div>
            </div>
        </section>
    );
}