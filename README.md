# ALPEM Frontend

Platform digital aspirasi dan pengaduan masyarakat dengan interface modern dan responsif.

## 🚀 Fitur Utama

- **Lapor Aspirasi/Pengaduan**: Form lengkap untuk mengumpulkan data aspirasi dan pengaduan
- **Daftar Aduan**: Lihat semua aduan dengan fitur search dan filter
- **Cek Status**: Pantau status pengaduan Anda secara real-time
- **Responsive Design**: Bekerja sempurna di desktop, tablet, dan mobile
- **Modern UI**: Interface yang menarik dengan animasi smooth
- **Secure**: Enkripsi data dan komunikasi aman dengan backend

## 📋 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) dengan React 19
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **API Client**: [Axios](https://axios-http.com/)
- **Linting**: [ESLint](https://eslint.org/)

## 🛠️ Instalasi & Setup

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Langkah Instalasi

1. **Clone atau masuk ke direktori project**
```bash
cd alpem-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Konfigurasi environment variables**

Buat file `.env.local` di root project dengan isi:
```
NEXT_PUBLIC_API_URL=http://localhost/alpem_project/api
```

Sesuaikan URL API sesuai dengan lokasi backend PHP Anda.

4. **Jalankan development server**
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## 📁 Struktur Direktori

```
app/
├── layout.tsx              # Root layout dengan Navbar & Footer
├── page.tsx                # Halaman beranda
├── globals.css             # Global styles & animations
├── lapor/
│   └── page.tsx            # Halaman form lapor aduan
├── aduan/
│   └── page.tsx            # Halaman daftar aduan
└── public/
    ├── status/
    │   └── page.tsx        # Halaman cek status aduan
    └── tentang/
        └── page.tsx        # Halaman tentang ALPEM

components/
├── Navbar.tsx              # Navigation bar
├── Footer.tsx              # Footer section
├── Hero.tsx                # Hero section di homepage
├── FormAduan.tsx           # Form untuk membuat aduan
├── AduanTable.tsx          # Tabel daftar aduan
└── StatusBadge.tsx         # Badge status aduan

services/
├── api.ts                  # Axios instance & interceptors
├── aduanService.ts         # API calls untuk aduan
├── authService.ts          # Authentication services
└── laporanService.ts       # Laporan services

types/
├── aduan.ts                # TypeScript types untuk Aduan
└── petugas.ts              # TypeScript types untuk Petugas
```

## 🌐 Halaman & Route

| Route | Deskripsi |
|-------|-----------|
| `/` | Beranda - Landing page |
| `/lapor` | Form Lapor Aduan |
| `/aduan` | Daftar Semua Aduan |
| `/public/status` | Cek Status Aduan |
| `/public/tentang` | Tentang ALPEM |

## 🎨 Design System

### Warna Utama
- **Primary Blue**: `#0d47a1` - `#1565c0`
- **Success Green**: `#00bfa5` - `#00897b`
- **Danger Red**: `#d32f2f` - `#c62828`
- **Gray**: `#f5f7fa` - `#171717`

### Components Reusable
- **Navbar**: Navigation dengan menu responsif
- **Footer**: Footer dengan multi-link dan social media
- **StatusBadge**: Badge untuk status aduan
- **Hero**: Section hero dengan animasi
- **AduanTable**: Tabel aduan dengan styling
- **FormAduan**: Form komprehensif dengan validasi

## 🔗 Integrasi API Backend

Frontend berkomunikasi dengan backend PHP di endpoint:
```
http://localhost/alpem_project/api/
```

### API Endpoints yang Digunakan

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/aduan/index.php` | Ambil semua aduan |
| GET | `/aduan/show.php?id={id}` | Ambil detail aduan |
| POST | `/aduan/store.php` | Buat aduan baru |

## 📝 Environment Variables

```env
# API Base URL
NEXT_PUBLIC_API_URL=http://localhost/alpem_project/api
```

## 🚀 Build & Deployment

### Development
```bash
npm run dev
```

### Build untuk Production
```bash
npm run build
npm start
```

### Lint Check
```bash
npm run lint
```

## 📦 Penggunaan Form

### Membuat Aduan Baru
1. Navigasi ke `/lapor`
2. Isi semua field yang diperlukan:
   - Nama Lengkap (required)
   - Nomor Kontak (required)
   - Alamat
   - NIK
   - Judul Aduan (required)
   - Kategori
   - Lokasi Kejadian
   - Uraian Detail (required)
3. Klik "Kirim Aduan"
4. Tunggu konfirmasi sukses

### Melihat Daftar Aduan
1. Navigasi ke `/aduan`
2. Gunakan fitur search dan filter untuk menemukan aduan
3. Klik "Lihat Detail" untuk melihat detail lengkap

### Cek Status Aduan
1. Navigasi ke `/public/status`
2. Masukkan nomor aduan Anda
3. Klik "Cari" untuk melihat status dan timeline

## 🐛 Troubleshooting

### API Connection Error
- Pastikan backend PHP sudah berjalan di `http://localhost/alpem_project`
- Cek konfigurasi `.env.local`
- Pastikan CORS enabled di backend

### Form Submission Failed
- Cek console browser untuk error message
- Pastikan semua field required terisi
- Cek network tab untuk melihat request/response

### Styling Issues
- Clear Next.js cache: `rm -rf .next`
- Reinstall Tailwind: `npm install -D tailwindcss`
- Rebuild: `npm run build`

## 📞 Support

Untuk bantuan dan pertanyaan:
- Email: info@alpem.id
- Telepon: (021) 1234-5678
- Live Chat: Tersedia di website

## 📄 Lisensi

Copyright © 2024 ALPEM. All rights reserved.

---

**Last Updated**: December 2024

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
