# 🎵 SIMPONI (Sistem Monitoring Progres Fisik Proyek)
> **Prototype Interaktif Pemantauan Infrastruktur Jalan, Jembatan, dan Fasilitas Umum** > *Dinas Pekerjaan Umum dan Penataan Ruang (PUPR) Kota Depok*

## 📌 Identitas Proyek & Tata Kelola
Aplikasi ini dikembangkan berdasarkan spesifikasi tata kelola PMBOK Principles dan framework eksekusi Scrum guna mengatasi masalah pelaporan progres yang tercecer.

* **Project Manager:** Fatimah Nazwa Siregar
* **Product Owner:** Kepala Bidang Pengawasan Proyek Infrastruktur
* **Total Alokasi Anggaran:** Rp 200.000.000,- (Investasi Strategis PUPR)
* **Durasi Proyek:** September 2026 – Desember 2026 (4 Bulan)
* **Wilayah Pilot Project:** Kecamatan Bojonggede, Kota Depok

## 🛠️ Stack Teknologi Yang Digunakan
Untuk menghasilkan *High-Fidelity Clickable Prototype* yang interaktif tanpa dependensi backend yang berat, proyek ini menggunakan arsitektur modern:
1. **HTML5:** Kerangka semantik utama halaman dashboard.
2. **Tailwind CSS v4:** Kerangka styling premium kelas industri yang responsif (Mobile-First Design).
3. **Vue.js 3 (Global CDN):** Framework frontend untuk manajemen status data reaktif di memori secara *real-time*.
4. **Chart.js:** Rendering grafik komparasi S-Curve Kumulatif secara dinamis.
5. **FontAwesome Icons:** Pustaka ikon grafis sistem navigasi terintegrasi.

## 🚀 Fitur Utama Yang Diimplementasikan (Bab 10 Functional Requirement)
* **[F01] Multi-Role View Simulation:** Simulasi perbedaan sudut pandang antara Admin Dinas dan Pengawas Lapangan.
* **[F02] Dashboard Real-Time S-Curve:** Grafik visualisasi otomatis perbandingan kontrak kerja vs realisasi fisik lapangan.
* **[F03] Geotagging Map Box:** Peta digital sebaran proyek dengan indikator pin berkedip (*animate-bounce*) untuk kondisi kritis/terlambat.
* **[F04 & F05] Input Progres & Evidence Upload:** Formulir penambahan progres mingguan dilengkapi simulasi unggah dokumentasi foto fisik lapangan.
* **[F07 & F08] Filtering, Search & Auto-Report:** Sistem pemilahan wilayah kecamatan serta simulasi tombol cetak draf PDF standar PUPR.

## 💻 Cara Menjalankan Aplikasi
1. Clone atau download folder repositori `SIMPONI-APP` ini.
2. Buka folder menggunakan **VS Code**.
3. Pastikan Anda telah menginstal ekstensi **Live Server** di VS Code.
4. Klik kanan pada file `index.html` dan pilih **"Open with Live Server"**.
5. Aplikasi siap didemonstrasikan di browser pada alamat `http://127.0.0.1:5500`.

---
*© 2026 SIMPONI Kelompok UAS • Manajemen Proyek Sistem Informasi Dinas PUPR Kota Depok.*