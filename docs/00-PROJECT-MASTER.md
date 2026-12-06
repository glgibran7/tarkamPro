# TARKAMPRO — PROJECT MASTER

**Project:** TarkamPro  
**Category:** SaaS Tournament Management Platform  
**Target Market:** Panitia turnamen sepak bola desa, tarkam, dan kompetisi lokal di Indonesia  
**Status:** Planning & Documentation  
**Frontend:** React.js + Vite  
**Backend:** Supabase  
**Database:** PostgreSQL

---

## 1. Project Identity

TarkamPro adalah platform SaaS untuk membantu panitia mengelola turnamen sepak bola secara digital.

Platform ini disewakan kepada penyelenggara turnamen. Setiap penyelenggara memiliki akun sendiri dan dapat mengelola beberapa turnamen tanpa dapat mengakses data penyelenggara lain.

TarkamPro menyediakan pengelolaan peserta, pemain, jadwal pertandingan, hasil pertandingan, klasemen, bracket, statistik, dan halaman publik turnamen.

## 2. Product Goals

Tujuan utama proyek:

1. Mempermudah pengelolaan turnamen sepak bola.
2. Mengurangi pencatatan manual.
3. Menyediakan pengelolaan pertandingan dan klasemen secara otomatis.
4. Menyediakan halaman publik untuk informasi turnamen.
5. Menyediakan sistem penyewaan akun bagi penyelenggara.
6. Memastikan keamanan dan isolasi data setiap penyelenggara.

## 3. User Roles

### 3.1 Super Admin

Pemilik platform TarkamPro.

Hak akses:

- Mengelola akun organizer.
- Membuat akun organizer secara manual.
- Mengatur masa sewa akun.
- Mengaktifkan dan menonaktifkan akun.
- Melihat seluruh data organizer.
- Melihat seluruh turnamen.
- Mengelola status langganan.

### 3.2 Organizer

Penyelenggara turnamen yang menyewa platform.

Hak akses:

- Mengelola profil sendiri.
- Membuat beberapa turnamen.
- Mengelola tim dan pemain.
- Mengelola jadwal pertandingan.
- Menginput hasil pertandingan.
- Mengelola kompetisi.
- Mengelola halaman publik turnamen.

Organizer tidak boleh mengakses data organizer lain.

### 3.3 Public Visitor

Pengunjung halaman publik.

Hak akses:

- Melihat informasi turnamen.
- Melihat daftar tim.
- Melihat jadwal pertandingan.
- Melihat hasil pertandingan.
- Melihat klasemen.
- Melihat bracket.
- Melihat statistik pemain.
- Melihat juara turnamen.

Public Visitor tidak memiliki akses untuk mengubah data.

## 4. Technology Stack

Teknologi utama:

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Supabase PostgreSQL
- Supabase Authentication
- Supabase Storage
- Supabase Realtime
- Supabase Edge Functions
- React Router
- Lucide React
- React Hook Form
- Zod

Jangan mengganti teknologi utama tanpa persetujuan dan pembaruan dokumentasi.

## 5. Product Modules

Modul utama:

1. Authentication
2. Super Admin Dashboard
3. Organizer Management
4. Subscription Management
5. Tournament Management
6. Team Management
7. Player Management
8. Roster Registration
9. Competition Engine
10. Match Center
11. Standings
12. Statistics
13. Public Tournament
14. Realtime Updates

## 6. Competition Formats

Sistem wajib mendukung:

- Group Stage
- Knockout
- League
- Group Stage + Knockout
- Home & Away

Setiap format harus mempunyai aturan pengelolaan jadwal dan hasil yang sesuai.

## 7. Roster Rules

Setiap turnamen harus dapat mengatur:

- Minimal pemain per tim.
- Maksimal pemain terdaftar per tim.
- Apakah penambahan pemain diperbolehkan pada babak berikutnya.
- Periode atau jendela pendaftaran pemain.
- Status penguncian roster.

Aturan wajib:

1. Jumlah pemain tidak boleh melebihi batas maksimal.
2. Jumlah pemain harus memenuhi batas minimal pada tahap validasi roster yang ditentukan.
3. Penambahan pemain hanya diperbolehkan jika diaktifkan oleh penyelenggara.
4. Penambahan pemain hanya dapat dilakukan pada periode pendaftaran yang sah.
5. Pemain dari tim yang sudah gugur tidak boleh dipindahkan ke tim lain.
6. Pemain yang sudah tercatat dalam DSP pertandingan resmi tidak boleh dihapus dari riwayat.
7. DSP yang sudah dikonfirmasi harus terkunci.
8. Perubahan roster harus memiliki riwayat audit.
9. Validasi roster wajib dilakukan di backend/database, bukan hanya frontend.

Detail implementasi mengikuti `12-ROSTER-REGISTRATION-RULES.md`.

## 8. Multi-Tenant Rules

TarkamPro menggunakan arsitektur multi-tenant.

Aturan:

- Satu organizer dapat memiliki banyak turnamen.
- Setiap organizer hanya dapat mengakses turnamen miliknya.
- Setiap data tenant harus memiliki relasi kepemilikan yang jelas.
- RLS Supabase wajib diterapkan pada seluruh tabel yang menyimpan data tenant.
- Service Role Key tidak boleh digunakan di frontend.
- Operasi administratif yang membutuhkan hak istimewa harus dilakukan melalui backend yang aman.

## 9. UI/UX Direction

Gaya visual:

- Dark mode sebagai tema utama.
- Terinspirasi dari antarmuka game sepak bola modern seperti eFootball dan EA Sports FC.
- Profesional, modern, dan mudah digunakan.
- Responsif untuk desktop, tablet, dan smartphone.

Warna dasar:

- Background: #0B1220
- Surface: #151F30
- Primary: #16A34A
- Accent: #22C55E
- Text: #F8FAFC

Gunakan desain yang konsisten pada seluruh modul.

## 10. Architecture Rules

Gunakan Feature-Based Architecture.

Setiap feature harus memiliki tanggung jawab yang jelas.

Hindari:

- Komponen React yang terlalu besar.
- Satu file yang mengurus banyak proses.
- Query database langsung tersebar di banyak komponen.
- Duplikasi business logic.
- Validasi penting yang hanya berada di frontend.

Business logic harus dipisahkan dari tampilan.

## 11. Coding Rules

Target panjang file:

| File              |        Target |
| ----------------- | ------------: |
| React component   | 100–200 baris |
| Custom hook       |  50–150 baris |
| Service           |  50–150 baris |
| Utility           |  30–100 baris |
| Validation schema |  50–150 baris |

Jika file mulai terlalu panjang, pecah berdasarkan tanggung jawab.

Ketentuan:

- Satu komponen memiliki satu tanggung jawab utama.
- Gunakan nama file dan fungsi yang konsisten.
- Hindari duplikasi kode.
- Gunakan reusable components.
- Pisahkan UI, hooks, services, schemas, dan utilities.
- Jangan membuat abstraksi berlebihan untuk kode sederhana.

## 12. Documentation Rules

Dokumentasi dalam folder `docs/` merupakan referensi utama proyek.

Sebelum mengerjakan suatu modul:

1. Baca PROJECT MASTER.
2. Baca dokumen modul terkait.
3. Periksa hanya file implementasi yang memiliki hubungan langsung.
4. Gunakan struktur database dan aturan yang sudah ditetapkan.

Jika ada perubahan keputusan:

1. Perbarui dokumen terkait.
2. Perbarui dokumen master jika perubahan memengaruhi keputusan global.
3. Catat perubahan di CHANGELOG.
4. Perbarui ADR jika keputusan arsitektur berubah.

Jangan membuat keputusan teknis yang bertentangan dengan dokumentasi tanpa persetujuan.

## 13. Development Workflow

Urutan pengerjaan:

1. Project Foundation
2. Authentication & Authorization
3. Super Admin
4. Organizer Management
5. Tournament Management
6. Team & Player Management
7. Roster Registration
8. Competition Engine
9. Match Center
10. Public Tournament
11. Realtime Updates
12. Testing
13. Deployment

Setiap tahap harus memiliki kriteria selesai sebelum masuk tahap berikutnya.

## 14. Quality Requirements

Setiap fitur wajib mempertimbangkan:

- Keamanan data.
- Validasi input.
- Error handling.
- Loading state.
- Empty state.
- Responsive layout.
- Hak akses.
- Konsistensi database.
- Pengujian fungsi utama.

Jangan menganggap fitur selesai hanya karena tampilannya sudah dibuat.

## 15. Core Principles

Prinsip utama pengembangan TarkamPro:

1. Security First.
2. Database Integrity.
3. Modular Architecture.
4. Consistent UI/UX.
5. Reusable Components.
6. Small and Maintainable Files.
7. Clear Business Logic.
8. Minimal Unnecessary Dependencies.
9. Documentation Before Implementation.
10. Test Before Completion.

---

**Dokumen ini merupakan sumber acuan utama seluruh pengerjaan TarkamPro.**
