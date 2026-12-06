# ADR-001 — TECH STACK

**Project:** TarkamPro  
**Status:** Accepted  
**Date:** 2026-12-06  
**Decision Owner:** Project Owner  
**Version:** 1.0  
**Related Document:** `02-TECH-STACK.md`

---

## 1. Context

TarkamPro merupakan platform SaaS untuk membantu penyelenggara turnamen sepak bola tarkam mengelola kompetisi secara digital.

Platform harus mendukung:

- Banyak organizer dalam satu platform.
- Setiap organizer dapat mengelola beberapa turnamen.
- Pengelolaan tim dan pemain.
- Pendaftaran dan validasi roster pemain.
- Sistem kompetisi dan klasemen.
- Pengelolaan pertandingan dan DSP.
- Website publik untuk setiap turnamen.
- Pembaruan informasi pertandingan secara realtime.
- Pengelolaan akun organizer dan masa sewa oleh Super Admin.

Teknologi yang dipilih harus memungkinkan pengembangan MVP secara efisien, memiliki struktur yang mudah dipelihara, serta tidak membuat implementasi terlalu kompleks.

Pemilihan teknologi juga harus mempertimbangkan penggunaan Supabase Free Plan selama tahap awal pengembangan dan MVP.

## 2. Decision

TarkamPro menggunakan teknologi berikut sebagai stack utama.

### 2.1 Frontend

| Teknologi       | Keputusan             |
| --------------- | --------------------- |
| Framework UI    | React.js              |
| Build Tool      | Vite                  |
| Bahasa          | JavaScript ES Modules |
| Styling         | Tailwind CSS          |
| Routing         | React Router          |
| Icons           | Lucide React          |
| Form Management | React Hook Form       |
| Validation      | Zod                   |
| Form Resolver   | @hookform/resolvers   |

### 2.2 Backend dan Database

| Teknologi         | Keputusan               |
| ----------------- | ----------------------- |
| Backend Platform  | Supabase                |
| Database          | PostgreSQL              |
| Authentication    | Supabase Auth           |
| File Storage      | Supabase Storage        |
| Realtime          | Supabase Realtime       |
| Server-side Logic | Supabase Edge Functions |
| Database Security | PostgreSQL RLS          |

### 2.3 Development Tools

| Teknologi                 | Keputusan    |
| ------------------------- | ------------ |
| Package Manager           | npm          |
| Version Control           | Git          |
| Code Language             | JavaScript   |
| Environment Configuration | `.env`       |
| Database Migration        | Supabase CLI |

### 2.4 Supabase Plan

Supabase Free Plan digunakan untuk:

- Pengembangan awal.
- Pengujian fitur.
- Pembuatan MVP.
- Validasi kebutuhan produk.

Penggunaan Free Plan bukan keputusan permanen untuk operasional SaaS jangka panjang.

Upgrade ke paket berbayar harus dilakukan setelah evaluasi kebutuhan dan persetujuan Project Owner.

## 3. Alternatives Considered

Alternatif berikut tidak dipilih untuk implementasi awal.

### 3.1 Next.js

Next.js tidak digunakan karena kebutuhan MVP saat ini dapat dipenuhi menggunakan React dan Vite.

Penggunaan React + Vite juga menjaga pemisahan frontend dan layanan backend Supabase.

Next.js dapat dievaluasi kembali jika kebutuhan SSR atau SEO menjadi prioritas utama.

### 3.2 Vue.js

Vue.js tidak dipilih karena proyek telah menetapkan React sebagai framework frontend utama.

Menggunakan satu framework membantu menjaga konsistensi implementasi dan menghindari penambahan teknologi yang tidak diperlukan.

### 3.3 Custom Backend

Backend khusus seperti Node.js dengan Express tidak digunakan pada tahap awal.

Supabase sudah menyediakan layanan database, autentikasi, storage, realtime, dan Edge Functions.

Custom backend dapat dipertimbangkan jika kebutuhan bisnis nantinya tidak dapat dipenuhi secara aman dan efisien oleh layanan Supabase.

### 3.4 Firebase

Firebase tidak dipilih karena TarkamPro membutuhkan model data relasional yang kuat.

PostgreSQL dinilai sesuai untuk relasi organizer, turnamen, tim, pemain, roster, pertandingan, dan klasemen.

Keputusan ini tidak berarti Firebase tidak mampu digunakan, tetapi PostgreSQL lebih sesuai dengan struktur data yang telah dirancang.

## 4. Rationale

### 4.1 React + Vite

Dipilih karena:

- Mendukung pengembangan UI berbasis komponen.
- Memiliki ekosistem library yang luas.
- Cocok untuk dashboard administrasi.
- Memudahkan pemisahan fitur.
- Memiliki proses development dan build yang sederhana.

### 4.2 JavaScript

JavaScript digunakan sesuai keputusan awal proyek.

Aturan penggunaannya:

- Menggunakan ES Modules.
- Menggunakan `const` dan `let`.
- Menghindari penggunaan `var`.
- Menggunakan async/await untuk operasi asynchronous.
- Memisahkan logic berdasarkan tanggung jawab.
- Menggunakan validasi runtime melalui Zod untuk data penting.

Migrasi ke TypeScript tidak dilakukan tanpa evaluasi dan persetujuan Project Owner.

### 4.3 Supabase

Supabase dipilih karena menyediakan layanan backend terintegrasi.

Manfaat utamanya:

- PostgreSQL untuk data relasional.
- Supabase Auth untuk autentikasi.
- RLS untuk isolasi data.
- Storage untuk logo dan aset turnamen.
- Realtime untuk pembaruan pertandingan.
- Edge Functions untuk operasi backend yang membutuhkan validasi khusus.

### 4.4 Tailwind CSS

Tailwind CSS dipilih agar styling lebih konsisten dan mudah dipelihara.

Seluruh komponen harus mengikuti pedoman desain dalam `08-UI-UX-GUIDELINES.md`.

### 4.5 React Hook Form dan Zod

Keduanya digunakan untuk menjaga konsistensi pengelolaan form dan validasi.

Aturan:

- Schema validasi dipisahkan dari komponen.
- Validasi frontend tidak menggantikan validasi backend.
- Aturan bisnis penting harus tetap diperiksa di database atau backend.

## 5. Consequences

### 5.1 Positive Consequences

- Pengembangan MVP lebih sederhana.
- Tidak perlu membangun seluruh backend dari awal.
- PostgreSQL mendukung relasi data kompleks.
- RLS membantu menerapkan isolasi tenant.
- Supabase Realtime mendukung pembaruan informasi pertandingan.
- Struktur React berbasis fitur mudah dikembangkan.
- Teknologi yang digunakan memiliki dokumentasi dan ekosistem yang luas.

### 5.2 Trade-offs

- Frontend React + Vite memerlukan strategi tambahan jika SEO tingkat lanjut membutuhkan SSR.
- Supabase Free Plan memiliki batas penggunaan sumber daya.
- Ketergantungan terhadap Supabase perlu diperhitungkan dalam desain sistem.
- Operasi sensitif membutuhkan Edge Functions atau mekanisme backend tepercaya.
- RLS harus dirancang dan diuji dengan benar.
- JavaScript tidak menyediakan pemeriksaan tipe statis seperti TypeScript.

Trade-off tersebut diterima untuk tahap awal proyek.

## 6. Architectural Constraints

Seluruh implementasi wajib mengikuti ketentuan berikut.

### 6.1 Frontend

- Menggunakan React + Vite.
- Menggunakan JavaScript.
- Tidak mencampur framework frontend lain.
- Menggunakan React Router.
- Menggunakan Tailwind CSS.
- Menggunakan Lucide React.
- Menggunakan React Hook Form dan Zod untuk form yang relevan.

### 6.2 Backend

- Menggunakan Supabase sebagai backend utama.
- PostgreSQL menjadi sumber data utama.
- RLS wajib diterapkan pada tabel yang menyimpan data tenant.
- Operasi sensitif harus divalidasi di backend.
- Service Role Key tidak boleh berada di frontend.
- Realtime hanya digunakan sebagai mekanisme pemberitahuan perubahan; database tetap menjadi sumber kebenaran.

### 6.3 Code Organization

Struktur frontend harus mengikuti arsitektur berbasis fitur dalam `03-ARCHITECTURE.md`.

Hindari:

- Komponen React yang terlalu besar.
- Satu service yang menangani seluruh modul.
- Duplikasi validasi.
- Query database tersebar di seluruh komponen.
- Business logic yang hanya dijalankan di frontend.

Target panjang file mengikuti `04-CODING-STANDARDS.md`.

Jika sebuah file mulai terlalu panjang, pecah berdasarkan tanggung jawabnya.

### 6.4 Database

- Perubahan struktur database dilakukan melalui migration.
- Tidak melakukan perubahan database produksi secara manual tanpa pencatatan.
- Foreign key dan constraint digunakan untuk menjaga integritas data.
- Operasi yang memerlukan konsistensi bersamaan harus menggunakan transaksi atau mekanisme database yang sesuai.

## 7. Hosting and Domain Decisions

Keputusan berikut belum ditetapkan:

| Komponen                  | Status                                             |
| ------------------------- | -------------------------------------------------- |
| Frontend Hosting Provider | TBD                                                |
| Domain Registrar          | TBD                                                |
| Main Domain               | TBD                                                |
| Wildcard DNS Provider     | TBD                                                |
| Production Monitoring     | TBD                                                |
| Backup Strategy           | Mengikuti evaluasi paket dan kebutuhan operasional |

Persyaratan domain:

- TarkamPro memiliki domain utama sendiri.
- Setiap turnamen dapat menggunakan subdomain.
- Contoh: `nama-turnamen.tarkampro.com`.
- Hosting harus mendukung wildcard subdomain.
- Konfigurasi DNS dan SSL/TLS harus mendukung seluruh subdomain yang digunakan.

Detail implementasi terdapat pada `09-ROUTING-AND-PUBLIC-PAGES.md` dan `22-DEPLOYMENT-GUIDE.md`.

## 8. Testing Tooling

Pemilihan teknologi pengujian tidak menjadi bagian dari keputusan ADR ini.

Tooling pengujian dan quality assurance mengikuti `21-TESTING-AND-QUALITY.md`.

Jika diperlukan perubahan terhadap tooling pengujian, perubahan tersebut harus dicatat pada dokumen yang relevan.

## 9. Implementation Guidance

Setiap AI Agent atau developer yang mengerjakan TarkamPro wajib:

1. Membaca `00-PROJECT-MASTER.md`.
2. Membaca `02-TECH-STACK.md`.
3. Membaca dokumen modul yang sedang dikerjakan.
4. Memeriksa hanya file sumber yang berkaitan langsung dengan pekerjaan.
5. Mengikuti struktur folder dan coding standards.
6. Tidak menambahkan dependency baru tanpa alasan teknis.
7. Tidak mengganti teknologi utama tanpa persetujuan.
8. Menguji perubahan pada fitur yang terdampak.
9. Memperbarui dokumentasi jika terdapat perubahan keputusan.

Tidak perlu memindai seluruh repository setiap kali mengerjakan satu fitur.

## 10. Review Triggers

Keputusan ini dapat dievaluasi kembali apabila:

- Supabase Free Plan tidak lagi mencukupi kebutuhan.
- Beban database meningkat secara signifikan.
- Realtime membutuhkan arsitektur yang lebih kompleks.
- Kebutuhan backend tidak dapat dipenuhi secara efisien oleh Supabase.
- SEO membutuhkan SSR atau prerendering.
- Ada kebutuhan migrasi ke TypeScript.
- Biaya operasional atau batas layanan menghambat perkembangan produk.

Evaluasi tidak otomatis berarti teknologi harus diganti.

Setiap perubahan harus melalui persetujuan Project Owner dan dicatat sebagai ADR baru atau revisi ADR ini.

## 11. Related Documents

- `00-PROJECT-MASTER.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `05-DATABASE-DESIGN.md`
- `07-MULTI-TENANCY-SECURITY.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `21-TESTING-AND-QUALITY.md`
- `22-DEPLOYMENT-GUIDE.md`
- `23-CHANGELOG.md`

---

**Final Decision:** React + Vite + JavaScript + Tailwind CSS + Supabase PostgreSQL dipertahankan sebagai stack resmi TarkamPro untuk tahap pengembangan awal dan MVP.

**Status:** Accepted  
**Effective Date:** 2026-12-06
