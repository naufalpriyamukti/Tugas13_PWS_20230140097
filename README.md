# Tugas Rumah Web Service

Aplikasi web sederhana yang terdiri dari basis data MySQL, API dengan Node.js (Express.js), dan antarmuka HTML + JavaScript untuk mengelola data pribadi (nama, tinggi badan, tanggal, dan gambar).

## Struktur Proyek

```
tugas-web-service/
├── uploads/            # Folder untuk menyimpan gambar yang di-upload
├── public/             # Folder untuk file antarmuka (HTML & JS)
│   ├── form.html       # Halaman form input
│   └── index.html      # Halaman untuk menampilkan daftar data
├── .env                # File konfigurasi kredensial database
├── package.json        # Daftar dependensi Node.js
├── server.js           # Kode utama API Node.js (Express.js)
└── db_schema.sql       # Skema database MySQL
```
## Prasyarat

Sebelum menjalankan aplikasi, pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/) (versi 14 atau lebih baru)
- [Server MySQL](https://dev.mysql.com/downloads/mysql/) (misalnya melalui XAMPP, WAMP, atau instalasi mandiri)

## Petunjuk Menjalankan Aplikasi

### 1. Pengaturan Database
1.  Buka *client* MySQL Anda (misalnya phpMyAdmin, MySQL Workbench, atau command line).
2.  Buat database baru dengan nama `webservice_db`.
3.  Impor file `db_schema.sql` ke dalam database `webservice_db` untuk membuat tabel `records`.

### 2. Konfigurasi Backend
1.  **Kloning atau Unduh Proyek**: Salin semua file proyek ini ke dalam satu folder.
2.  **Konfigurasi Kredensial**:
    - Buat file bernama `.env` di direktori utama proyek.
    - Salin konten di bawah ini ke dalam file `.env` dan sesuaikan dengan konfigurasi MySQL Anda.
      ```
      DB_HOST=localhost
      DB_USER=root
      DB_PASSWORD=password_mysql_anda # Ganti dengan password Anda
      DB_NAME=webservice_db
      ```
3.  **Instal Dependensi**: Buka terminal di direktori utama proyek dan jalankan perintah:
    ```bash
    npm install
    ```

### 3. Menjalankan Server
1.  Setelah semua dependensi terinstal, jalankan server dengan perintah:
    ```bash
    node server.js
    ```
2.  Jika berhasil, Anda akan melihat pesan di terminal: `Server berjalan di http://localhost:3000`.

### 4. Mengakses Aplikasi
1.  **Halaman Daftar Data**: Buka browser dan akses URL `http://localhost:3000` atau `http://localhost:3000/index.html`.
2.  **Halaman Form Input**: Untuk menambah data baru, akses URL `http://localhost:3000/form.html`.