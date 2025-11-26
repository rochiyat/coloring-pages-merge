# 🎨 Coloring Page Merger

Aplikasi web modern untuk menggabungkan halaman mewarnai dengan gambar referensi berwarna. Sempurna untuk membuat lembar kerja mewarnai yang menyertakan contoh hasil akhir.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=flat-square&logo=tailwind-css)

## 🎥 Demo

<div align="center">
  <a href="https://jam.dev/c/9887aad0-ff0f-4d21-87ba-322073fdef95?startFrom=0.00" target="_blank">
    <img src="https://jam.dev/c/9887aad0-ff0f-4d21-87ba-322073fdef95/thumbnail" alt="Demo Video" width="600" />
  </a>
  <p><em>Klik gambar untuk melihat demo lengkap</em></p>
</div>

> **Catatan**: Jam.dev tidak mendukung embed iframe di GitHub README. Klik thumbnail di atas untuk menonton video demo.

## 📸 Screenshot

<div align="center">
  <img src="./public/image-merge.png" alt="ColorMerge Screenshot" width="800" />
  <p><em>Interface aplikasi ColorMerge</em></p>
</div>

## ✨ Fitur Utama

- **Upload Mudah**: Drag & drop atau klik untuk upload gambar outline dan referensi
- **Kustomisasi Fleksibel**: 
  - 7 bentuk referensi (kotak, lingkaran, rounded, bintang, hexagon, hati, diamond)
  - 6 posisi penempatan (pojok dan tengah)
  - Ukuran referensi dapat disesuaikan (5-40% dari lebar canvas)
- **Pilihan Output**:
  - Ukuran original, A4 (595x842px), atau custom
  - Format file: PNG, JPEG, JPG
- **Preview Real-time**: Lihat hasil sebelum download
- **Responsive Design**: Bekerja sempurna di desktop dan mobile
- **Dark Mode**: Dukungan tema gelap/terang

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ atau yang lebih baru
- pnpm (atau npm/yarn)

### Instalasi

```bash
# Clone repository
git clone <repository-url>
cd my-v0-project

# Install dependencies
pnpm install

# Jalankan development server
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📦 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) dengan App Router
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Components**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Form Handling**: React Hook Form + Zod
- **Theme**: next-themes
- **Analytics**: Vercel Analytics

## 🎯 Cara Penggunaan

1. **Upload Gambar Outline**: Klik atau drag gambar halaman mewarnai (hitam putih)
2. **Upload Gambar Referensi**: Klik atau drag gambar berwarna sebagai contoh
3. **Atur Pengaturan**:
   - Pilih bentuk referensi (kotak, lingkaran, dll)
   - Tentukan posisi referensi di canvas
   - Sesuaikan ukuran referensi
   - Pilih ukuran output dan format file
4. **Merge**: Klik tombol "Merge Images"
5. **Download**: Klik "Download" untuk menyimpan hasil

## 📁 Struktur Proyek

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── image-merger.tsx  # Komponen utama merger
│   ├── image-upload-zone.tsx
│   ├── header.tsx
│   ├── hero.tsx
│   ├── features.tsx
│   └── footer.tsx
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
└── public/              # Static assets
```

## 🛠️ Scripts

```bash
# Development
pnpm dev

# Build untuk production
pnpm build

# Jalankan production build
pnpm start

# Linting
pnpm lint
```

## 🎨 Kustomisasi

### Menambah Bentuk Baru

Edit file `components/image-merger.tsx` dan tambahkan case baru di fungsi `drawShapeClipPath()`:

```typescript
case "your-shape":
  // Implementasi path shape Anda
  break;
```

### Mengubah Tema

Tema dapat dikustomisasi melalui Tailwind CSS configuration dan CSS variables di `app/globals.css`.

## 📝 License

Lihat file [LICENSE](LICENSE) untuk detail.

## 🤝 Contributing

Kontribusi selalu diterima! Silakan:

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## 📧 Kontak

Untuk pertanyaan atau saran, silakan buka issue di repository ini.

---

Dibuat dengan ❤️ menggunakan Next.js dan React
