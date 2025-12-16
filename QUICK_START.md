# 🚀 ALPEM Frontend - Quick Start Guide

## ⚡ Mulai Dalam 3 Langkah

### 1️⃣ Setup Project
```bash
cd c:\Users\LENOVO\project\alpem-frontend
npm install  # (jika belum dilakukan)
```

### 2️⃣ Start Development Server
```bash
npm run dev
```
- Server akan berjalan di `http://localhost:3000`
- Port otomatis pindah ke 3001 jika 3000 sudah terpakai

### 3️⃣ Buka di Browser
```
http://localhost:3000
```

---

## 📍 Cek Backend PHP Anda

Pastikan backend PHP sudah running di:
```
http://localhost/alpem_project/api
```

**Verifikasi dengan buka di browser:**
```
http://localhost/alpem_project/api/aduan/index.php
```

Jika muncul JSON array, backend siap!

---

## 🗺️ Navigasi Halaman

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| 🏠 Beranda | `/` | Landing page dengan features |
| 📝 Lapor Aduan | `/lapor` | Form untuk membuat aduan baru |
| 📋 Daftar Aduan | `/aduan` | Lihat semua aduan dengan filter |
| 📍 Cek Status | `/public/status` | Cek status aduan Anda |
| ℹ️ Tentang | `/public/tentang` | Info tentang ALPEM |

---

## 🎨 Customization

### Ubah Warna Utama
Edit di `app/globals.css`:
```css
.gradient-primary {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}
```

### Ubah Logo/Judul
Edit di `components/Navbar.tsx`:
```tsx
<Link href="/">
  <div>ALPEM</div>  // Ubah text ini
</Link>
```

### Ubah URL API
Edit di `.env.local`:
```
NEXT_PUBLIC_API_URL=http://your-backend-url/api
```

---

## 🐛 Troubleshooting

### ❌ Error: Port 3000 sudah terpakai
**Solusi**: Server akan otomatis gunakan port 3001 atau:
```bash
npm run dev -- -p 3002  # Gunakan port 3002
```

### ❌ Error: "Unable to acquire lock"
**Solusi**: Hapus folder .next:
```bash
rm -r .next
npm run dev
```

### ❌ Error: API connection failed
**Solusi**: 
1. Cek backend PHP running
2. Cek URL di `.env.local` benar
3. Cek CORS enabled di backend

### ❌ Error: Form submission gagal
**Solusi**:
1. Buka browser DevTools (F12)
2. Lihat Console tab untuk error message
3. Lihat Network tab untuk response

---

## 📦 Build untuk Production

### Build Process
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy Vercel (Optional)
```bash
npm install -g vercel
vercel
```

---

## 🔑 Important Notes

1. **Environment Setup**: `.env.local` sudah ada, sesuaikan URL API sesuai kebutuhan
2. **Axios Installed**: Package sudah terinstall, siap digunakan
3. **CORS**: Pastikan backend PHP allow CORS requests
4. **Database**: Backend PHP harus terhubung ke database `db_alpem1`

---

## 📚 Useful Commands

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build production
npm start                # Start production server

# Linting
npm run lint             # Check code quality

# Clean Cache
rm -r .next              # Remove build cache
rm -r node_modules       # Remove dependencies
npm install              # Reinstall dependencies
```

---

## ✅ Checklist Sebelum Production

- [ ] Backend PHP running & terhubung database
- [ ] URL API di `.env.local` sudah benar
- [ ] Test semua halaman di browser
- [ ] Test form submission
- [ ] Test search & filter
- [ ] Test status checking
- [ ] Build tanpa error: `npm run build`
- [ ] Test production: `npm run build && npm start`
- [ ] Mobile responsiveness cek
- [ ] Browser compatibility test

---

## 🎓 Learning Resources

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Axios**: https://axios-http.com/docs/intro

---

## 📞 Need Help?

Lihat file dokumentasi lengkap:
- `README.md` - Complete documentation
- `PERUBAHAN.md` - Summary of all changes
- `DESIGN_PREVIEW.md` - Design & UX details

---

**Siap memulai? Buka terminal dan jalankan:**
```bash
cd c:\Users\LENOVO\project\alpem-frontend
npm run dev
```

🎉 Happy coding!
