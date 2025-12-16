# 🎨 ALPEM Frontend - Preview Desain

## Deskripsi Halaman & Features

### 🏠 **Halaman Beranda (`/`)**
**Fitur:**
- Hero section dengan gradient background & blob animations
- 3 stat cards (1000+ aduan, 95% kepuasan, 24/7 layanan)
- 6 feature cards dengan icon & deskripsi
- How-it-works section dengan 4 langkah visual
- CTA section dengan 2 buttons (Lapor Sekarang, Lihat Daftar)

**Design:**
- Background: Gradient blue-purple
- Typography: Bold headlines, readable body text
- Colors: Primary Blue (#0d47a1), Success Green (#00bfa5)
- Animations: Smooth slideInDown, slideInUp

---

### 📝 **Halaman Lapor Aduan (`/lapor`)**
**Fitur:**
- Header dengan title & subtitle
- 3 info cards tentang keamanan
- Form komprehensif dengan:
  - Nama Lengkap (required)
  - Nomor Kontak (required)
  - Alamat
  - NIK
  - Judul Aduan (required)
  - Kategori dropdown
  - Lokasi Kejadian
  - Uraian Detail (required, textarea)
- Tips section dengan 4 tips membuat laporan efektif
- Submit button dengan loading state
- Success/Error message display

**Design:**
- Form fields: Rounded corners, focus ring blue
- Labels: Clear & required indicators
- Glass effect background
- Organized grid layout
- Helpful tips in boxes

---

### 📋 **Halaman Daftar Aduan (`/aduan`)**
**Fitur:**
- Header dengan title
- 4 statistics cards (Total, Menunggu, Diproses, Selesai)
- Filter section dengan:
  - Search input (nama, kontak, lokasi)
  - Status filter dropdown
  - Refresh button
- Responsive table dengan columns:
  - ID Aduan
  - Nama Pelapor
  - Kontak
  - Lokasi
  - Status Badge
  - Lihat Detail link
- Loading state
- Empty state message
- CTA untuk membuat aduan baru

**Design:**
- Stat cards: Color-coded (Blue, Yellow, Blue, Green)
- Table: Hover effects, zebra striping
- Responsive: Scrollable table di mobile
- Status badges: Color-coded dengan icon

---

### 📍 **Halaman Cek Status (`/public/status`)**
**Fitur:**
- Search form untuk masukkan nomor aduan
- Result display dengan:
  - Status badge
  - Nomor aduan
  - Info pelapor (nama, kontak, lokasi)
  - Info penanganan (petugas, status)
  - Deskripsi aduan
  - Timeline visual (3 steps)
- Help section dengan FAQ
- Error handling

**Design:**
- Status bar: Gradient background
- Timeline: Visual progress indicator
- Cards: Organized information layout
- Icons: Visual cues untuk setiap bagian
- Help box: Light background, easy to read

---

### ℹ️ **Halaman Tentang (`/public/tentang`)**
**Fitur:**
- What is ALPEM section dengan description
- Vision & Mission cards (2 columns)
- 4 Values cards (Security, Transparency, Efficiency, Accountability)
- 6 Featured features dengan icon
- Team members section (3 people)
- Contact information
- Comprehensive content

**Design:**
- Multi-section layout
- Icon-based visual hierarchy
- Color-coded values
- Professional typography
- Informative & engaging

---

## 🎨 **Desain Konsistensi**

### **Warna Palette**
```
Primary Blue:      #0d47a1 - #1565c0 (Gradient)
Success Green:     #00bfa5 - #00897b (Gradient)
Danger Red:        #d32f2f - #c62828 (Gradient)
Light Gray:        #f5f7fa
White:             #ffffff
Dark Gray:         #171717 - #666
```

### **Typography**
- **Headlines**: Bold, 2xl-5xl sizes
- **Body Text**: Regular weight, 14-18px
- **Labels**: Semibold, 12-14px
- **Font**: Inter, -apple-system, BlinkMacSystemFont, Segoe UI

### **Components Reusable**
- **Navbar**: Sticky, glass effect, responsive menu
- **Footer**: Multi-column, social links
- **Buttons**: Gradient background, hover effects, disabled state
- **Cards**: Glass effect, hover animations, shadow
- **Forms**: Rounded inputs, focus ring, validation feedback
- **Badges**: 4 status colors dengan icon
- **Tables**: Responsive, hover effects

### **Animations**
- **slideInDown**: Header elements
- **slideInUp**: Main content
- **fadeIn**: Background elements
- **blob**: Floating background shapes
- **card-hover**: Cards lift on hover

### **Responsive Design**
- **Mobile**: Full-width, single column
- **Tablet**: 2 columns, optimized touch
- **Desktop**: 3-4 columns, full features
- **Breakpoints**: sm (640px), md (768px), lg (1024px)

---

## 🎯 **User Journey**

### Pengunjung Baru
1. Kunjungi `/` (Landing)
2. Baca tentang ALPEM di features
3. Klik "Lapor Sekarang" → `/lapor`
4. Isi form & submit
5. Dapat nomor aduan

### Pengguna Aktif
1. Kunjungi `/aduan`
2. Lihat daftar aduan
3. Search/filter untuk menemukan
4. Lihat detail atau buat laporan baru

### Status Checker
1. Kunjungi `/public/status`
2. Masukkan nomor aduan
3. Lihat status & timeline
4. Baca FAQ

---

## 💡 **Key Design Decisions**

1. **Glass Effect** - Modern, minimalist look
2. **Gradient Colors** - Vibrant, professional appearance
3. **Smooth Animations** - Engage users, improve UX
4. **Card-Based Layout** - Clean organization
5. **Responsive First** - Mobile-optimized
6. **Clear CTAs** - Easy navigation
7. **Consistent Spacing** - Professional layout
8. **Status Colors** - Quick visual understanding
9. **Icons & Emoji** - Visual interest
10. **Accessible Forms** - Clear labels & validation

---

## 🚀 **Performance Optimizations**

- ✅ Optimized Tailwind CSS (only used classes)
- ✅ Component-based (code splitting)
- ✅ Next.js Image optimization ready
- ✅ Minimal JavaScript
- ✅ CSS in JS (Tailwind)
- ✅ No external fonts needed (system fonts)

---

## 🔄 **Integration Points**

### Frontend ↔ Backend
```
Frontend (Next.js)
    ↓
Axios API Client
    ↓
Backend API
    ↓
PHP Controllers
    ↓
MySQL Database
```

### Data Flow
- **Form Submission**: FormAduan → aduanService.createAduan() → POST /aduan/store.php
- **List View**: AduanPage → aduanService.getAduan() → GET /aduan/index.php
- **Detail View**: StatusPage → aduanService.getAduanById() → GET /aduan/show.php?id={id}

---

**Selesai! Frontend siap dijalankan dan tampil profesional.** ✨
