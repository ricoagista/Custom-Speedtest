# 🚀 Custom Speedtest

> **⚠️ WORK IN PROGRESS (WIP) ⚠️**
> 
> Proyek ini masih dalam tahap pengembangan.

## 📝 Deskripsi

Ini adalah aplikasi tes kecepatan internet (speedtest) minimalis yang dibangun menggunakan **Node.js** dan **Express**. Aplikasi ini menyediakan backend sederhana untuk menguji latensi (ping), kecepatan unduh (download), dan kecepatan unggah (upload).

## ✨ Fitur

- 📡 **Ping Endpoint**: `/api/ping` untuk mengukur latensi.
- ⬇️ **Download Test**: `/api/download` (default 10MB, ukuran bisa disesuaikan lewat query param `size`).
- ⬆️ **Upload Test**: `/api/upload` (menerima data raw stream, limit hingga 500MB).
- 🔓 **CORS Enabled**: Mendukung Cross-Origin Resource Sharing.

## 📋 Prasyarat

Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (versi LTS disarankan)

## 🛠️ Instalasi

1. Clone repositori ini atau unduh file source code.
2. Buka terminal di direktori proyek.
3. Instal dependensi:

```bash
npm install
```

## 🚀 Cara Menjalankan (Standar)

Jalankan server menggunakan perintah berikut:

```bash
npm start
```

Server akan berjalan secara default di `http://localhost:3000`.

## 🐳 Menjalankan dengan Docker

Jika Anda memilih menggunakan Docker, pastikan Docker dan Docker Compose sudah terinstal.

### Menggunakan Docker Compose (Disarankan)

1. Jalankan perintah:

```bash
docker-compose up -d --build
```

2. Aplikasi akan berjalan di `http://localhost:3000`.

### Menggunakan Docker CLI Manual

1. Build image:

```bash
docker build -t custom-speedtest .
```

2. Jalankan container:

```bash
docker run -d -p 3000:3000 --name speeding custom-speedtest
```

## 📂 Struktur Proyek

- 🖥️ `server.js`: File utama server backend.
- 🌐 `public/`: Direktori untuk file frontend statis (HTML, CSS, JS).
- 📦 `package.json`: Informasi proyek dan dependensi.

## ✍️ Author

**Rico Shandika Jovial Agista**

- GitHub: [@ricoagista](https://github.com/ricoagista)
- LinkedIn: [Rico Shandika Jovial Agista](https://www.linkedin.com/in/ricoshandikajovialagista/)
- Email: ricoagista@gmail.com

---
© 2026 Rico Shandika Jovial Agista. All rights reserved.
