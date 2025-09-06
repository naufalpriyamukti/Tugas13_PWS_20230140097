// Import dependensi yang diperlukan
const express = require('express');
const mysql = require('mysql2/promise');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
require('dotenv').config(); // Memuat variabel dari file .env

// Inisialisasi aplikasi Express
const app = express();
const port = 3000;

// Middleware
app.use(cors()); // Mengizinkan permintaan dari origin yang berbeda (untuk pengembangan)
app.use(express.json()); // Mem-parsing body permintaan JSON
app.use(express.urlencoded({ extended: true })); // Mem-parsing body dari form URL-encoded

// Menyajikan file statis dari folder 'public' (untuk HTML & JS)
app.use(express.static(path.join(__dirname, 'public')));
// Menyajikan file yang di-upload dari folder 'uploads'
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Konfigurasi koneksi database menggunakan informasi dari .env
const dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Konfigurasi Multer untuk penyimpanan file gambar
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Folder tempat menyimpan gambar
    },
    filename: function (req, file, cb) {
        // Membuat nama file unik untuk menghindari tumpang tindih
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// === ENDPOINTS API ===

// Endpoint GET /api/records: Membaca semua data dari database
app.get('/api/records', async (req, res) => {
    try {
        const [rows] = await dbPool.query('SELECT id, nama, tinggi_badan, tanggal, gambar_path FROM records ORDER BY created_at DESC');
        
        // Format tanggal ke YYYY-MM-DD untuk konsistensi
        const formattedRows = rows.map(row => ({
            ...row,
            tanggal: new Date(row.tanggal).toISOString().split('T')[0]
        }));

        res.json(formattedRows);
    } catch (error) {
        console.error('Error fetching records:', error);
        res.status(500).json({ message: 'Error pada server saat mengambil data.' });
    }
});

// Endpoint POST /api/records: Menyimpan data baru (termasuk upload gambar)
app.post('/api/records', upload.single('gambar'), async (req, res) => {
    // Validasi sederhana
    if (!req.body.nama || !req.body.tinggi_badan || !req.body.tanggal || !req.file) {
        return res.status(400).json({ message: 'Semua field (nama, tinggi badan, tanggal, gambar) wajib diisi.' });
    }

    const { nama, tinggi_badan, tanggal } = req.body;
    const gambar_path = req.file.filename; // Nama file yang disimpan oleh multer

    try {
        const query = 'INSERT INTO records (nama, tinggi_badan, tanggal, gambar_path) VALUES (?, ?, ?, ?)';
        await dbPool.query(query, [nama, tinggi_badan, tanggal, gambar_path]);
        res.status(201).json({ message: 'Data berhasil disimpan!' });
    } catch (error) {
        console.error('Error saving record:', error);
        res.status(500).json({ message: 'Error pada server saat menyimpan data.' });
    }
});

// Menjalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
    console.log('Halaman utama: http://localhost:3000/index.html');
    console.log('Halaman form: http://localhost:3000/form.html');
});