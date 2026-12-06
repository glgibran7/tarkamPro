# TARKAMPRO — TECHNOLOGY STACK

**Document:** 02-TECH-STACK.md  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-05

---

## 1. Technology Overview

TarkamPro menggunakan arsitektur web application dengan React sebagai frontend dan Supabase sebagai backend platform.

**Ketentuan utama:**

- Seluruh pengembangan harus mengutamakan penggunaan layanan gratis.
- Supabase menggunakan Free Plan.
- Jangan menggunakan fitur yang mengharuskan upgrade ke paket berbayar.
- Gunakan teknologi yang sederhana, stabil, dan mudah dipelihara.
- Jangan mengganti teknologi utama tanpa persetujuan.

### 1.1 Technology Stack

| Layer            | Technology              |
| ---------------- | ----------------------- |
| Frontend         | React.js                |
| Build Tool       | Vite                    |
| Language         | JavaScript (ES Modules) |
| Styling          | Tailwind CSS            |
| Database         | PostgreSQL              |
| Backend Platform | Supabase Free Plan      |
| Authentication   | Supabase Auth           |
| File Storage     | Supabase Storage        |
| Realtime         | Supabase Realtime       |
| Server Functions | Supabase Edge Functions |
| Routing          | React Router            |
| Icons            | Lucide React            |
| Form             | React Hook Form         |
| Validation       | Zod                     |
| Form Resolver    | @hookform/resolvers     |
| Package Manager  | npm                     |
| Version Control  | Git                     |

Versi dependency harus kompatibel satu sama lain dan dikunci melalui `package-lock.json`.

---

## 2. Frontend

### 2.1 React.js

Digunakan untuk membangun antarmuka aplikasi.

Ketentuan:

- Gunakan functional components.
- Gunakan React Hooks.
- Gunakan JSX.
- Pisahkan komponen berdasarkan tanggung jawab.
- Hindari komponen dengan business logic terlalu banyak.
- Gunakan reusable components untuk elemen UI berulang.
- Hindari penggunaan class components untuk implementasi baru.

### 2.2 Vite

Digunakan sebagai development server dan build tool.

Ketentuan:

- Gunakan Vite untuk development.
- Gunakan Vite untuk production build.
- Gunakan konfigurasi yang sederhana.
- Jangan menambahkan plugin Vite tanpa kebutuhan yang jelas.

### 2.3 JavaScript

Bahasa utama proyek adalah JavaScript.

Ketentuan:

- Gunakan JavaScript ES Modules.
- Gunakan `import` dan `export`.
- Gunakan async/await untuk operasi asynchronous.
- Gunakan penamaan variabel dan fungsi yang deskriptif.
- Hindari penggunaan `any`-like patterns atau tipe data tidak jelas jika dapat dihindari.
- Jangan menggunakan TypeScript pada tahap awal.

TypeScript hanya dapat digunakan jika ada perubahan keputusan proyek yang disetujui.

### 2.4 Tailwind CSS

Digunakan untuk styling seluruh aplikasi.

Ketentuan:

- Gunakan utility classes.
- Buat komponen UI reusable.
- Hindari duplikasi konfigurasi visual.
- Gunakan CSS variables atau design tokens untuk warna dan tema.
- Gunakan responsive breakpoints secara konsisten.
- Hindari inline styling jika dapat menggunakan utility classes.
- Pisahkan global styles dari komponen.

Tema utama menggunakan dark mode dengan identitas visual sepak bola modern.

Warna dasar:

| Token      | Color   |
| ---------- | ------- |
| Background | #0B1220 |
| Surface    | #151F30 |
| Primary    | #16A34A |
| Accent     | #22C55E |
| Text       | #F8FAFC |

---

## 3. Routing

Gunakan React Router.

Routing dibagi menjadi:

- Authentication Routes.
- Super Admin Routes.
- Organizer Routes.
- Public Tournament Routes.

Ketentuan:

1. Gunakan route guard untuk halaman yang membutuhkan autentikasi.
2. Pisahkan layout berdasarkan area aplikasi.
3. Hindari duplikasi konfigurasi route.
4. Gunakan lazy loading untuk halaman yang sesuai.
5. Tangani halaman Not Found.
6. Tangani akses yang tidak diizinkan.

Route organizer wajib memeriksa:

- Status autentikasi.
- Role pengguna.
- Status akun.
- Status masa sewa.
- Hak akses terhadap data yang diminta.

Pemeriksaan frontend tidak menggantikan validasi backend dan RLS.

### 3.1 Public Tournament Routing

Halaman publik menggunakan konsep subdomain per turnamen.

Contoh:

`https://nama-turnamen.domainanda.com`

Ketentuan:

- Routing publik harus dapat mengidentifikasi turnamen berdasarkan hostname.
- Setiap turnamen memiliki identitas publik yang unik.
- Halaman publik hanya menampilkan data yang telah dipublikasikan.
- Tidak boleh menggunakan Supabase Service Role Key di browser.
- Subdomain menggunakan domain aplikasi yang dimiliki TarkamPro.

Custom Domain Supabase tidak diperlukan untuk implementasi ini.

Detail implementasi mengikuti `09-ROUTING-AND-PUBLIC-PAGES.md`.

---

## 4. Backend Platform

### 4.1 Supabase

Supabase digunakan sebagai backend utama TarkamPro.

**Keputusan paket: Supabase Free Plan.**

Seluruh implementasi harus mempertimbangkan batas penggunaan paket gratis.

Layanan yang digunakan:

### PostgreSQL

Digunakan untuk:

- Menyimpan data aplikasi.
- Menyimpan relasi antarentitas.
- Menjalankan constraint dan trigger.
- Menyediakan transaksi database.
- Menjalankan database functions.
- Menjaga integritas business rules.

### Supabase Auth

Digunakan untuk:

- Login.
- Logout.
- Session management.
- Password reset.
- Pengelolaan identitas pengguna.

### Supabase Storage

Digunakan untuk:

- Logo turnamen.
- Logo tim.
- Foto pemain.
- Aset publik lainnya.

### Supabase Realtime

Digunakan untuk:

- Pembaruan skor.
- Pembaruan hasil pertandingan.
- Pembaruan status pertandingan.
- Pembaruan informasi kompetisi.
- Pembaruan data publik yang memerlukan realtime.

### Supabase Edge Functions

Digunakan untuk:

- Operasi administratif dengan hak istimewa.
- Pembuatan akun organizer.
- Validasi operasi Super Admin.
- Operasi server-side yang membutuhkan validasi khusus.
- Integrasi layanan eksternal jika diperlukan.

---

## 5. Supabase Free Plan Policy

Bagian ini merupakan ketentuan wajib untuk seluruh implementasi TarkamPro.

### 5.1 General Rules

- Gunakan Supabase Free Plan.
- Jangan mengasumsikan fitur paket berbayar tersedia.
- Jangan membuat ketergantungan terhadap layanan berbayar.
- Pantau penggunaan resource secara berkala.
- Periksa batas kuota terbaru melalui Supabase Dashboard dan dokumentasi resmi.

### 5.2 Database Optimization

Ketentuan:

- Gunakan query yang efisien.
- Gunakan pagination untuk daftar data.
- Hindari mengambil seluruh data tanpa kebutuhan.
- Buat index pada kolom yang sering digunakan.
- Hindari query berulang.
- Hindari penyimpanan data duplikat yang tidak diperlukan.
- Jangan menyimpan file gambar sebagai binary data di database.
- Gunakan transaksi untuk operasi yang melibatkan beberapa perubahan data.

### 5.3 Storage Optimization

Ketentuan:

- Kompres gambar sebelum upload.
- Gunakan format gambar yang efisien seperti WebP jika kompatibel.
- Batasi ukuran file berdasarkan kebutuhan.
- Hindari upload file yang sama berulang kali.
- Gunakan struktur folder yang terorganisasi.
- Hapus file yang tidak digunakan melalui prosedur yang aman.
- Gunakan kebijakan akses Storage yang sesuai.

### 5.4 Realtime Optimization

Ketentuan:

- Gunakan realtime hanya pada fitur yang membutuhkannya.
- Gunakan filter berdasarkan pertandingan atau turnamen.
- Hindari subscription global yang tidak diperlukan.
- Bersihkan subscription ketika komponen dilepas.
- Hindari subscription ganda.
- Jangan mengirim event realtime untuk setiap perubahan yang tidak penting.

### 5.5 Edge Functions Optimization

Ketentuan:

- Gunakan Edge Functions untuk operasi server-side yang benar-benar diperlukan.
- Hindari pemanggilan fungsi berulang.
- Validasi request sebelum menjalankan proses.
- Jangan menggunakan Edge Functions untuk menggantikan query database sederhana.
- Jangan mengekspos secret atau service role ke frontend.

### 5.6 Project Availability

Free Plan dapat memiliki batasan operasional, termasuk kemungkinan project dijeda akibat periode tidak aktif.

Ketentuan:

- Pantau status project.
- Periksa koneksi aplikasi secara berkala.
- Dokumentasikan prosedur pemulihan project.
- Lakukan pengujian setelah project dipulihkan.
- Jangan menganggap Free Plan memiliki jaminan uptime untuk operasional bisnis.

### 5.7 Backup Policy

Karena Free Plan tidak menyediakan fitur backup otomatis seperti paket berbayar tertentu, TarkamPro wajib memiliki prosedur backup sendiri.

Ketentuan:

- Lakukan ekspor database secara berkala.
- Simpan backup di luar project Supabase utama.
- Jangan menyimpan satu-satunya backup di dalam project yang sama.
- Dokumentasikan prosedur restore.
- Uji proses pemulihan data.
- Backup harus mencakup data penting aplikasi.

### 5.8 Usage Monitoring

Pantau penggunaan:

- Database size.
- Storage size.
- Egress.
- Monthly Active Users.
- Realtime messages.
- Realtime connections.
- Edge Function invocations.

Jika penggunaan mendekati batas paket:

1. Identifikasi sumber penggunaan.
2. Optimalkan query dan proses terkait.
3. Kurangi penggunaan resource yang tidak diperlukan.
4. Evaluasi kebutuhan upgrade jika optimasi tidak mencukupi.

### 5.9 Paid Features Restriction

Jangan menggunakan fitur yang mengharuskan paket berbayar tanpa persetujuan.

Contoh:

- Supabase Custom Domain berbayar.
- Point-in-Time Recovery.
- Paid compute upgrades.
- Fitur backup berbayar.
- Paid image transformations.
- Fitur tambahan yang tidak tersedia pada Free Plan.

Jika fitur yang dibutuhkan tidak tersedia, cari alternatif gratis terlebih dahulu.

---

## 6. Database Rules

Database menggunakan PostgreSQL melalui Supabase.

Ketentuan:

- Gunakan primary key UUID.
- Gunakan foreign key untuk relasi.
- Gunakan constraint untuk integritas data.
- Gunakan index pada kolom pencarian dan relasi yang sering digunakan.
- Gunakan timestamp untuk pencatatan waktu.
- Gunakan transaksi untuk operasi yang melibatkan beberapa perubahan data.
- Gunakan database function untuk aturan bisnis yang harus atomik.
- Gunakan trigger jika diperlukan untuk menjaga konsistensi data.
- Hindari duplikasi data yang tidak diperlukan.

Jangan mengandalkan validasi frontend untuk menjaga integritas database.

Aturan bisnis penting harus tetap divalidasi pada database atau backend.

---

## 7. Authentication and Security

Gunakan Supabase Auth untuk autentikasi.

Ketentuan keamanan:

- RLS wajib aktif pada tabel yang memuat data privat.
- Service Role Key hanya boleh digunakan di lingkungan server.
- Jangan menyimpan secret key di source code frontend.
- Validasi role dilakukan di backend/database.
- Gunakan Edge Functions untuk operasi administratif yang membutuhkan service role.
- Gunakan prinsip least privilege.
- Jangan mengandalkan route guard frontend sebagai satu-satunya keamanan.
- Jangan memberikan akses database lebih luas daripada kebutuhan pengguna.

### 7.1 Environment Security

Variabel frontend yang diperbolehkan:

`VITE_SUPABASE_URL`

`VITE_SUPABASE_ANON_KEY`

Catatan:

- Anon key atau publishable key boleh digunakan di frontend dengan RLS yang benar.
- Secret key dan Service Role Key tidak boleh menggunakan prefix `VITE_`.
- Secret server-side disimpan dalam konfigurasi rahasia Edge Functions.
- File `.env` tidak boleh dimasukkan ke Git.
- Sediakan `.env.example` tanpa nilai secret.

---

## 8. Forms and Validation

Gunakan:

- React Hook Form.
- Zod.
- @hookform/resolvers.

Tanggung jawab:

**React Hook Form**

- Mengelola state form.
- Mengelola submission.
- Mengelola error input.

**Zod**

- Memvalidasi struktur data.
- Memvalidasi format input.
- Menentukan aturan validasi frontend.

**Database**

- Menjaga constraint.
- Memastikan integritas relasi.
- Menjalankan validasi business rules.

Schema validasi dipisahkan dari komponen form.

Jangan menumpuk seluruh aturan validasi di dalam komponen halaman.

---

## 9. UI Icons

Gunakan Lucide React.

Ketentuan:

- Hindari emoji sebagai pengganti icon antarmuka.
- Gunakan icon yang konsisten.
- Icon harus memiliki makna yang jelas.
- Gunakan ukuran dan stroke yang konsisten.
- Gunakan icon yang sesuai dengan konteks fitur.

---

## 10. Code Organization

Gunakan Feature-Based Architecture.

Setiap feature dapat memiliki:

- `components/`
- `hooks/`
- `services/`
- `schemas/`
- `pages/`
- `utils/`

Tidak semua feature harus memiliki seluruh folder tersebut. Buat hanya yang diperlukan.

Contoh:

```text
features/
└── tournaments/
    ├── components/
    ├── hooks/
    ├── services/
    ├── schemas/
    ├── pages/
    └── index.js
```

Ketentuan:

- Satu file memiliki tanggung jawab utama.
- Pisahkan UI dari business logic.
- Pisahkan query database dari komponen.
- Hindari file yang terlalu panjang.
- Gunakan reusable components jika memang diperlukan.
- Hindari abstraksi berlebihan.

Target panjang file mengikuti `04-CODING-STANDARDS.md`.

---

## 11. State Management

Pada tahap awal:

- Gunakan React Context untuk state global yang benar-benar diperlukan.
- Gunakan React Hooks untuk state lokal.
- Gunakan Supabase sebagai sumber data utama.
- Hindari menduplikasi data server ke banyak state global.
- Jangan menambahkan library state management tanpa kebutuhan yang jelas.

---

## 12. API and Data Access

Ketentuan:

- Pisahkan query database dari komponen UI.
- Gunakan service layer.
- Gunakan penamaan fungsi yang konsisten.
- Tangani loading, success, empty, dan error state.
- Hindari query database yang tersebar langsung pada banyak komponen.
- Jangan mengekspos data internal ke halaman publik.
- Gunakan pagination untuk data berukuran besar.
- Gunakan validasi backend untuk operasi penting.

Format hasil service harus konsisten dan mudah digunakan oleh hooks.

---

## 13. Testing

Testing dilakukan secara bertahap.

Kategori:

- Unit testing.
- Component testing.
- Integration testing.
- Database/RLS testing.
- End-to-end testing.

Ketentuan:

- Uji business logic secara terpisah.
- Uji pembatasan akses antarorganizer.
- Uji validasi roster.
- Uji penguncian DSP.
- Uji perhitungan klasemen.
- Uji perubahan hasil pertandingan.
- Uji halaman publik.
- Uji error handling.

Library testing ditentukan pada tahap implementasi dan tidak boleh ditambahkan tanpa kebutuhan yang jelas.

Testing lokal diutamakan agar tidak menghabiskan kuota Supabase Free.

---

## 14. Dependency Rules

Prinsip:

- Gunakan dependency seminimal mungkin.
- Jangan menambahkan library hanya untuk menggantikan fungsi sederhana.
- Hindari library yang memiliki fungsi tumpang tindih.
- Dokumentasikan dependency penting.
- Periksa kompatibilitas sebelum upgrade versi.
- Gunakan versi stabil.
- Kunci versi dependency melalui lockfile.

Sebelum memasang dependency baru, pastikan:

1. Fungsinya benar-benar dibutuhkan.
2. Tidak dapat diselesaikan secara sederhana menggunakan teknologi yang sudah tersedia.
3. Kompatibel dengan proyek.
4. Tidak mengharuskan layanan berbayar.
5. Tidak menambah kompleksitas yang tidak diperlukan.

---

## 15. Technology Change Policy

Perubahan teknologi harus:

1. Memiliki alasan teknis yang jelas.
2. Menjelaskan dampak terhadap sistem.
3. Memastikan kompatibilitas dengan Supabase Free Plan.
4. Memperbarui dokumen ini.
5. Memperbarui `00-PROJECT-MASTER.md` jika keputusan global berubah.
6. Dicatat dalam ADR jika memengaruhi arsitektur.

AI Agent tidak boleh mengganti teknologi utama atas inisiatif sendiri.

---

## 16. Official References

Dokumentasi resmi:

- React: https://react.dev/
- Vite: https://vite.dev/
- Tailwind CSS: https://tailwindcss.com/docs
- Supabase: https://supabase.com/docs
- Supabase Pricing: https://supabase.com/pricing
- React Router: https://reactrouter.com/
- Lucide: https://lucide.dev/
- React Hook Form: https://react-hook-form.com/
- Zod: https://zod.dev/

Batas kuota dan fitur Free Plan harus diperiksa kembali melalui dokumentasi resmi sebelum deployment.

---

## 17. Related Documents

- `00-PROJECT-MASTER.md`
- `01-PROJECT-OVERVIEW.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `06-AUTHENTICATION-AUTHORIZATION.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `22-DEPLOYMENT-GUIDE.md`

---

**FINAL RULE:**

TarkamPro harus dapat dikembangkan dan menjalankan MVP menggunakan teknologi yang tercantum dalam dokumen ini, dengan Supabase Free Plan sebagai batas layanan backend selama tahap awal.

Jangan menambahkan layanan berbayar, mengganti teknologi, atau memperkenalkan dependency baru tanpa alasan teknis dan persetujuan yang jelas.
