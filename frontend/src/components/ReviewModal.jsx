import React, { useState, useEffect } from 'react';
import axios from 'axios';

const modalOverlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center',
    alignItems: 'center', zIndex: 9999
};

const modalContentStyle = {
    background: 'white', color: 'black', padding: '20px', borderRadius: '10px',
    width: '90%', maxWidth: '500px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    borderTop: '5px solid #4A90E2'
};

export default function ReviewModal({ isOpen, onClose, billiard }) {
    const [reviewsData, setReviewsData] = useState([]);
    const [reviewForm, setReviewForm] = useState({ nama: '', rating: 5, komentar: '' });

    // Gunakan IP Laptop Anda di sini
    const API_BASE_URL = 'http://localhost:5000/api'; 

    // Ambil data saat modal dibuka atau tempat billiard berubah
    useEffect(() => {
        if (isOpen && billiard) {
            fetchReviews();
        }
    }, [isOpen, billiard]);

    const fetchReviews = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/reviews/${billiard.judul}`);
            if (response.data.success) {
                setReviewsData(response.data.data);
            }
        } catch (error) {
            console.error("Gagal mengambil ulasan:", error);
        }
    };

    const submitReview = async () => {
        if (!reviewForm.nama || !reviewForm.komentar) {
            return alert("Nama dan komentar wajib diisi!");
        }

        try {
            await axios.post(`${API_BASE_URL}/review`, {
                billiard_judul: billiard.judul,
                nama_user: reviewForm.nama,
                rating: reviewForm.rating,
                komentar: reviewForm.komentar
            });
            setReviewForm({ nama: '', rating: 5, komentar: '' });
            fetchReviews(); // Refresh ulasan tanpa tutup modal
        } catch (error) {
            console.error("Gagal mengirim ulasan:", error);
            alert("Terjadi kesalahan saat mengirim ulasan.");
        }
    };

    if (!isOpen || !billiard) return null;

    return (
        <div className="review-modal-overlay" style={modalOverlayStyle}>
            <div className="review-modal-content" style={modalContentStyle}>
                
                {/* Header Modal */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                    <h3 style={{ margin: 0, color: '#333' }}>Ulasan: {billiard.judul}</h3>
                    <button onClick={onClose} style={{ background: '#ccc', color: '#333', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold' }}>✕</button>
                </div>

                {/* Daftar Ulasan */}
                <div className="review-list" style={{ maxHeight: '200px', overflowY: 'auto', margin: '15px 0', padding: '10px', background: '#f0f7ff', borderRadius: '8px' }}>
                    {reviewsData.length > 0 ? (
                        reviewsData.map((rev, idx) => (
                            <div key={idx} style={{ marginBottom: '12px', borderBottom: '1px solid #d1e3f8', paddingBottom: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <strong style={{ color: '#2c3e50' }}>{rev.nama_user}</strong>
                                    <span style={{ color: '#f39c12' }}>{'⭐'.repeat(rev.rating)}</span>
                                </div>
                                <p style={{ margin: '5px 0', fontSize: '14px', color: '#555' }}>{rev.komentar}</p>
                            </div>
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', color: '#888', fontStyle: 'italic' }}>Belum ada ulasan untuk tempat ini.</p>
                    )}
                </div>

                {/* Form Tambah Ulasan */}
                <div className="review-form" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input type="text" placeholder="Nama Anda" value={reviewForm.nama} onChange={(e) => setReviewForm({...reviewForm, nama: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ced4da', outlineColor: '#4A90E2' }} />
                    <select value={reviewForm.rating} onChange={(e) => setReviewForm({...reviewForm, rating: parseInt(e.target.value)})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ced4da' }}>
                        <option value={5}>⭐⭐⭐⭐⭐ (Sangat Bagus)</option>
                        <option value={4}>⭐⭐⭐⭐ (Bagus)</option>
                        <option value={3}>⭐⭐⭐ (Cukup)</option>
                        <option value={2}>⭐⭐ (Kurang)</option>
                        <option value={1}>⭐ (Sangat Kurang)</option>
                    </select>
                    <textarea placeholder="Tulis ulasan Anda..." value={reviewForm.komentar} onChange={(e) => setReviewForm({...reviewForm, komentar: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ced4da', resize: 'none', height: '70px', outlineColor: '#4A90E2' }} />
                    <button onClick={submitReview} style={{ background: '#4A90E2', color: 'white', fontWeight: 'bold', border: 'none', padding: '12px', borderRadius: '6px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(74, 144, 226, 0.3)' }}>Kirim Ulasan</button>
                </div>

            </div>
        </div>
    );
}