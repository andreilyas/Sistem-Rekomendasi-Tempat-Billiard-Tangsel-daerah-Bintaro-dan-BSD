import React from 'react';

export default function Footer() {
    return (
        <footer id="about" className="main-footer" data-aos="fade-up" data-aos-duration="1000">
            <div className="footer-container">
                <div className="footer-section">
                    <h3 className="footer-logo">Billiard<span> Tangerang Selatan</span></h3>
                    <p>Platform rekomendasi tempat billiard terbaik di Tangerang Selatan. Membantu orang menemukan meja berkualitas dengan harga yang pas.</p>
                </div>
                <div className="footer-section">
                    <h4>Navigasi</h4>
                    <ul>
                        <li><a href="#home">Cari Lokasi</a></li>
                        <li><a href="#fasilitas-section">Fasilitas</a></li>
                        <li><a href="#about">Tentang Kami</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Developer</h4>
                    <p>Dikembangkan oleh <strong>Andre Ilyas</strong></p>
                    <p>Teknologi: Node.js, React, & Leaflet JS</p>
                    <div className="social-icons">
                        <a href="#">IG</a> <a href="#">GH</a> <a href="#">LI</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Billiard Tangerang Selatan. All Rights Reserved.</p>
            </div>
        </footer>
    );
}