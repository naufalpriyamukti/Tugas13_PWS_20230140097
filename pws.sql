-- Buat database baru jika belum ada (opsional, bisa dibuat manual)
CREATE DATABASE IF NOT EXISTS pws_db;

-- Gunakan database yang telah dibuat
USE pws_db;

-- Buat tabel 'records' untuk menyimpan data
-- Struktur tabel sesuai spesifikasi: nama, tinggi_badan, tanggal, gambar
CREATE TABLE IF NOT EXISTS records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    tinggi_badan INT NOT NULL,
    tanggal DATE NOT NULL,
    gambar_path VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contoh data untuk pengujian (opsional)
INSERT INTO records (nama, tinggi_badan, tanggal, gambar_path) VALUES
('Budi Santoso', 175, '2025-08-15', 'contoh1.jpg'),
('Ani Lestari', 162, '2025-08-16', 'contoh2.jpg');