# 🚀 Panduan Menjalankan ALPEM - Aplikasi Pengaduan Masyarakat

## 📋 Daftar Isi
1. [Persyaratan Sistem](#persyaratan-sistem)
2. [Setup Backend](#setup-backend)
3. [Setup Frontend](#setup-frontend)
4. [Menjalankan Aplikasi](#menjalankan-aplikasi)
5. [Demo Account](#demo-account)
6. [Struktur Database](#struktur-database)
7. [API Endpoints](#api-endpoints)
8. [Troubleshooting](#troubleshooting)

---

## ✅ Persyaratan Sistem

- **PHP**: 7.4 atau lebih tinggi
- **MySQL**: 5.7 atau lebih tinggi
- **Node.js**: 16 atau lebih tinggi
- **XAMPP**: Versi terbaru
- **Browser**: Chrome, Firefox, Safari, atau Edge

---

## 🏗️ Setup Backend

### 1. Aktifkan XAMPP
```bash
# Buka XAMPP Control Panel
# Klik tombol "Start" untuk Apache dan MySQL
```

### 2. Setup Database
```bash
# Buka phpMyAdmin di http://localhost/phpmyadmin
# Create database baru: db_alpem1
# Import file SQL dari folder alpem_project/database/
```

### 3. Verifikasi Koneksi Backend
```bash
# Buka di browser:
# http://localhost/alpem_project/
# Seharusnya tidak ada error

# Test API login:
# POST http://localhost/alpem_project/api/auth/login.php
# Body: {"username": "admin", "password": "password", "role": "admin"}
```

---

## 💻 Setup Frontend

### 1. Buka Terminal & Navigate ke Frontend
```powershell
cd c:\Users\LENOVO\project\alpem-frontend
```

### 2. Install Dependencies
```powershell
npm install
```

### 3. Konfigurasi Environment
Pastikan file `.env.local` sudah ada dengan isi:
```
NEXT_PUBLIC_API_URL=http://localhost/alpem_project/api
```

---

## 🎯 Menjalankan Aplikasi

### Terminal 1 - Jalankan Dev Server Frontend
```powershell
cd c:\Users\LENOVO\project\alpem-frontend
npm run dev
```

Buka browser dan akses:
```
http://localhost:3000
```

### Terminal 2 - Pastikan XAMPP Running
```
Apache: ON ✓
MySQL: ON ✓
```

---

## 👤 Demo Account

### Admin Account
```
URL: http://localhost:3000/auth/login

Username: admin
Password: password (atau sesuai di database)
Role: Admin

Dashboard: http://localhost:3000/admin/dashboard
```

### Petugas Account
```
Username: petugas
Password: password
Role: Petugas

Dashboard: http://localhost:3000/petugas/dashboard
```

### Public (Tidak Perlu Login)
```
Beranda: http://localhost:3000
Lapor Aduan: http://localhost:3000/lapor
Daftar Aduan: http://localhost:3000/aduan
Cek Status: http://localhost:3000/public/status
Tentang: http://localhost:3000/public/tentang
```

---

## 📊 Struktur Database

### Tabel: aduan
```
- Id_Aduan (int, PK, AI)
- Nama_Pelapor (varchar)
- Kontak (varchar)
- Alamat (varchar)
- NIK (varchar)
- Judul_Aduan (varchar)
- Kategori (varchar)
- Lokasi_Kejadian (varchar)
- Deskripsi (text)
- Tanggal_Aduan (datetime)
- Status (enum: Pending, Sedang Diproses, Selesai)
- Bukti_Foto (varchar)
```

### Tabel: petugas
```
- Id_Petugas (int, PK, AI)
- Nama_Petugas (varchar)
- Username (varchar, UNIQUE)
- Email (varchar)
- No_Telp (varchar)
- Alamat (varchar)
- Password (varchar - HASHED)
- Role (enum: admin, petugas)
- Status (enum: Aktif, Nonaktif)
```

### Tabel: tanggapan
```
- Id_Tanggapan (int, PK, AI)
- Id_Aduan (int, FK)
- Id_Petugas (int, FK)
- Status (enum: Pending, Sedang Diproses, Selesai)
- Tanggapan (text)
- Waktu_Tanggapan (datetime)
```

---

## 🔌 API Endpoints

### Auth
```
POST /api/auth/login.php
Request: {username, password, role}
Response: {success, message, data: {id_petugas, nama_petugas, role, token}}
```

### Aduan (Public)
```
GET /api/aduan/index.php
Response: {success, data: [...]}

GET /api/aduan/show.php?id=1
Response: {success, data: {...}}

POST /api/aduan/store.php
Request: {nama_pelapor, kontak, alamat, nik, judul, kategori, lokasi, deskripsi}
Response: {success, message, data}
```

### Petugas (Admin)
```
POST /api/petugas/create.php
Request: {Nama_Petugas, Email, No_Telp, Alamat, Role, Status}
Response: {success, message, data}

PUT /api/petugas/update.php?id=1
Request: {Nama_Petugas, Email, No_Telp, Alamat, Status}
Response: {success, message}

DELETE /api/petugas/delete.php?id=1
Response: {success, message}
```

### Tanggapan (Admin)
```
POST /api/tanggapan/create.php
Request: {Id_Aduan, Id_Petugas, Tanggapan, Status}
Response: {success, message, data}

PUT /api/tanggapan/update.php?id=1
Request: {Status, Tanggapan}
Response: {success, message}
```

---

## 🐛 Troubleshooting

### Error: "ERR_CONNECTION_REFUSED"
**Solusi:**
- Pastikan dev server sudah berjalan: `npm run dev`
- Jika port 3000 sudah terpakai, gunakan: `npm run dev -- -p 3001`

### Error: "Failed to fetch from API"
**Solusi:**
- Pastikan Apache dan MySQL XAMPP menyala
- Cek `.env.local` sudah benar
- Buka di terminal: `curl http://localhost/alpem_project/api/auth/login.php`

### Error: "Page not found (404)"
**Solusi:**
- Pastikan URL benar dan sudah hard refresh: `Ctrl + Shift + R`
- Clear cache: `rm -r .next`
- Rebuild: `npm run build && npm run dev`

### Login Gagal
**Solusi:**
- Pastikan username dan password sesuai di database
- Cek field password sudah di-hash: `password_hash()`
- Verifikasi database koneksi sudah benar

### CORS Error
**Solusi:**
- Pastikan backend sudah set headers CORS:
  ```php
  header('Access-Control-Allow-Origin: *');
  header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
  ```

---

## 📝 File Penting

```
Frontend:
├── app/
│   ├── auth/login/page.tsx          → Halaman login
│   ├── admin/                        → Admin pages
│   │   ├── dashboard/page.tsx
│   │   ├── petugas/page.tsx
│   │   ├── tanggapan/page.tsx
│   │   ├── laporan/page.tsx
│   │   └── settings/page.tsx
│   └── (halaman public)
├── services/
│   ├── api.ts                       → Axios config
│   ├── authService.ts               → Login logic
│   ├── aduanService.ts              → Aduan CRUD
│   └── adminService.ts              → Admin CRUD
├── context/
│   └── AuthContext.tsx              → User state management
└── middleware.ts                    → Route protection

Backend:
├── api/
│   ├── auth/login.php               → Login endpoint
│   ├── aduan/index.php              → Get semua aduan
│   ├── aduan/store.php              → Create aduan
│   ├── petugas/create.php           → Create petugas
│   ├── petugas/update.php           → Update petugas
│   ├── petugas/delete.php           → Delete petugas
│   ├── tanggapan/create.php         → Create tanggapan
│   └── tanggapan/update.php         → Update tanggapan
├── config/
│   ├── koneksi.php                  → Database connection
│   └── functions.php                → Helper functions
└── auth/
    └── proses_login.php             → Legacy login
```

---

## ✨ Fitur Aplikasi

### 🔓 Public Features
- ✅ Lapor aduan dengan form lengkap
- ✅ Melihat daftar aduan dengan search & filter
- ✅ Cek status aduan dengan timeline
- ✅ Halaman tentang ALPEM

### 👨‍💼 Admin Features
- ✅ Dashboard dengan statistics
- ✅ Kelola petugas (CRUD)
- ✅ Kelola tanggapan aduan
- ✅ Lihat laporan & analytics
- ✅ Pengaturan sistem
- ✅ User profile & logout

### 🔐 Security
- ✅ Authentication dengan password hash
- ✅ Role-based access control (Admin/Petugas)
- ✅ Protected routes dengan middleware
- ✅ Token-based session management
- ✅ CORS protection

---

## 📞 Support

Jika ada pertanyaan atau error, periksa:
1. Browser console untuk error messages
2. Terminal output untuk backend errors
3. Network tab di browser DevTools
4. Database phpMyAdmin untuk data integrity

Good luck! 🚀
