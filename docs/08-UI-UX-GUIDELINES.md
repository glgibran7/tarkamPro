# 08 — UI/UX GUIDELINES

**Project:** TarkamPro  
**Document:** UI/UX Guidelines  
**Version:** 1.0  
**Status:** Approved for Initial Implementation  
**Last Updated:** 2026-12-06

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan standar desain antarmuka dan pengalaman pengguna untuk seluruh aplikasi TarkamPro.

Tujuannya:

- Membangun identitas visual yang konsisten.
- Membuat dashboard mudah dipahami.
- Mempermudah panitia mengelola turnamen.
- Menghadirkan tampilan modern dengan nuansa sepak bola.
- Memastikan aplikasi nyaman digunakan di desktop, tablet, dan smartphone.
- Menghindari perbedaan desain antar-modul.
- Menetapkan standar komponen UI agar tidak dibuat berulang kali.

Seluruh halaman harus mengikuti panduan ini kecuali terdapat keputusan desain khusus yang terdokumentasi.

## 2. Design Direction

### 2.1 Konsep Visual

TarkamPro menggunakan konsep:

**Modern Football Management SaaS**

Inspirasi visual berasal dari:

- eFootball.
- EA Sports FC.
- Modern sports analytics dashboard.
- Professional SaaS dashboard.

Karakter visual:

- Dark mode sebagai tema utama.
- Tampilan modern dan sporty.
- Warna hijau sebagai identitas sepak bola.
- Kontras yang jelas.
- Card dengan sudut membulat.
- Layout rapi dan tidak terlalu padat.
- Informasi pertandingan mudah dibaca.
- Animasi ringan dan fungsional.

### 2.2 Prinsip Desain

1. **Clarity:** Informasi harus mudah dibaca.
2. **Consistency:** Komponen memiliki gaya yang sama.
3. **Efficiency:** Pengguna dapat menyelesaikan pekerjaan dengan langkah minimal.
4. **Responsiveness:** Layout menyesuaikan ukuran perangkat.
5. **Accessibility:** Warna, teks, dan interaksi harus mudah digunakan.
6. **Performance:** Hindari animasi dan efek visual berlebihan.

## 3. Color System

### 3.1 Brand Colors

Warna utama TarkamPro:

| Token      | Hex       | Penggunaan                       |
| ---------- | --------- | -------------------------------- |
| Background | `#0B1220` | Latar utama                      |
| Surface    | `#151F30` | Card dan panel                   |
| Primary    | `#16A34A` | Tombol utama dan identitas brand |
| Accent     | `#22C55E` | Highlight dan aksen              |
| Text       | `#F8FAFC` | Teks utama                       |

### 3.2 Supporting Colors

| Token            | Hex       | Penggunaan                   |
| ---------------- | --------- | ---------------------------- |
| Surface Elevated | `#1C293D` | Dropdown dan modal           |
| Border           | `#263449` | Garis pembatas               |
| Text Secondary   | `#94A3B8` | Teks sekunder                |
| Text Muted       | `#64748B` | Teks tambahan                |
| Success          | `#22C55E` | Status berhasil              |
| Warning          | `#F59E0B` | Peringatan                   |
| Danger           | `#EF4444` | Error dan tindakan berbahaya |
| Info             | `#3B82F6` | Informasi                    |

Gunakan warna status secara konsisten.

Contoh:

- Tournament ongoing: hijau.
- Tournament draft: abu-abu.
- Tournament suspended: merah.
- Registration open: hijau.
- Registration closed: abu-abu atau merah sesuai konteks.
- Match live: hijau dengan indikator khusus.
- Match completed: abu-abu atau biru.

Jangan menggunakan warna hanya sebagai pembeda dekoratif tanpa makna.

### 3.3 CSS Variables

Gunakan CSS variables sebagai sumber warna utama.

```css
:root {
  --color-background: #0b1220;
  --color-surface: #151f30;
  --color-surface-elevated: #1c293d;

  --color-primary: #16a34a;
  --color-accent: #22c55e;

  --color-text: #f8fafc;
  --color-text-secondary: #94a3b8;
  --color-text-muted: #64748b;

  --color-border: #263449;

  --color-success: #22c55e;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-info: #3b82f6;
}
```

Komponen harus menggunakan token warna, bukan membuat warna baru secara sembarangan.

## 4. Typography

### 4.1 Font

Gunakan font sans-serif modern.

Rekomendasi utama:

- Inter.

Alternatif:

- Geist Sans.
- Plus Jakarta Sans.

Gunakan satu keluarga font utama agar konsisten.

### 4.2 Typography Scale

| Elemen          |  Ukuran | Weight |
| --------------- | ------: | ------ |
| Page Heading    | 28–32px | 700    |
| Section Heading | 20–24px | 600    |
| Card Heading    | 16–18px | 600    |
| Body            | 14–16px | 400    |
| Secondary       | 13–14px | 400    |
| Caption         |    12px | 400    |
| Button          |    14px | 600    |

Gunakan line-height yang nyaman dibaca.

Jangan menggunakan heading terlalu besar pada dashboard yang menampilkan banyak informasi.

## 5. Spacing dan Layout

### 5.1 Spacing Scale

Gunakan skala spacing berbasis kelipatan 4px.

| Token | Nilai |
| ----- | ----: |
| XS    |   4px |
| SM    |   8px |
| MD    |  12px |
| LG    |  16px |
| XL    |  24px |
| 2XL   |  32px |
| 3XL   |  48px |

Hindari penggunaan nilai spacing acak jika token yang tersedia sudah mencukupi.

### 5.2 Border Radius

| Komponen     | Radius |
| ------------ | -----: |
| Small Button |    8px |
| Input        |    8px |
| Card         |   12px |
| Large Card   |   16px |
| Modal        |   16px |
| Badge        |  999px |

### 5.3 Dashboard Layout

Layout dashboard utama:

```text
+------------------------------------------------------+
| Sidebar       | Topbar                               |
|               |--------------------------------------|
| Logo          | Page Title             User Profile  |
|               |                                      |
| Dashboard     | Main Content                         |
| Tournaments   |                                      |
| Teams         | Cards / Tables / Charts              |
| Players       |                                      |
| Matches       |                                      |
| Settings      |                                      |
|               |                                      |
+------------------------------------------------------+
```

Desktop:

- Sidebar tetap di sisi kiri.
- Topbar berada di bagian atas.
- Main content menggunakan ruang yang tersedia.
- Konten memiliki batas lebar yang nyaman.
- Sidebar dapat memiliki mode collapsed.

Mobile:

- Sidebar berubah menjadi drawer atau navigation menu.
- Topbar lebih sederhana.
- Konten menggunakan satu kolom jika diperlukan.
- Tabel kompleks menggunakan horizontal scrolling atau tampilan alternatif berbentuk card.

## 6. Responsive Design

Gunakan pendekatan mobile-first.

Breakpoint standar:

| Breakpoint    |        Ukuran |
| ------------- | ------------: |
| Mobile        |       < 640px |
| Tablet        |  640px–1023px |
| Desktop       | 1024px–1279px |
| Large Desktop |      ≥ 1280px |

### 6.1 Mobile

Prioritas:

- Informasi utama terlihat tanpa terlalu banyak scrolling.
- Tombol mudah ditekan.
- Form tidak terlalu padat.
- Navigation mudah diakses.
- Tidak ada konten yang terpotong.
- Tabel dapat dibaca melalui scroll atau layout alternatif.

### 6.2 Tablet

- Gunakan layout dua kolom jika sesuai.
- Sidebar dapat menggunakan mode compact.
- Card dashboard menyesuaikan lebar layar.
- Form tetap nyaman digunakan.

### 6.3 Desktop

- Gunakan sidebar penuh.
- Dashboard dapat menampilkan beberapa card dalam satu baris.
- Tabel menggunakan ruang yang tersedia.
- Konten tidak melebar berlebihan.

Jangan hanya menguji pada satu resolusi layar.

## 7. Theme System

### 7.1 Default Theme

Dark mode menjadi tema utama TarkamPro.

### 7.2 Theme Support

Arsitektur UI harus memungkinkan light mode pada pengembangan berikutnya.

Untuk MVP, implementasi dark mode diprioritaskan. Light mode dapat ditambahkan setelah sistem token warna dan komponen stabil.

### 7.3 Theme Rules

- Gunakan CSS variables.
- Jangan hardcode warna di banyak komponen.
- Semua komponen harus memiliki kontras yang cukup.
- Status tidak boleh dibedakan hanya berdasarkan warna.
- Perubahan tema tidak boleh merusak layout.

## 8. Iconography

Gunakan **Lucide React** sebagai library icon utama.

Contoh:

| Fungsi        | Icon                  |
| ------------- | --------------------- |
| Dashboard     | `LayoutDashboard`     |
| Tournament    | `Trophy`              |
| Teams         | `Shield`              |
| Players       | `Users`               |
| Matches       | `Swords`              |
| Standings     | `ListOrdered`         |
| Statistics    | `ChartNoAxesCombined` |
| Settings      | `Settings`            |
| Search        | `Search`              |
| Notifications | `Bell`                |
| Add           | `Plus`                |
| Edit          | `Pencil`              |
| Delete        | `Trash2`              |
| Calendar      | `CalendarDays`        |
| Clock         | `Clock`               |
| Menu          | `Menu`                |
| Close         | `X`                   |

Aturan:

- Gunakan icon dari Lucide React.
- Ukuran icon harus konsisten.
- Icon harus memiliki fungsi yang jelas.
- Tombol icon-only wajib memiliki accessible label.
- Jangan menggunakan emoji sebagai pengganti icon antarmuka.

## 9. Component Design System

Komponen UI umum harus dibuat reusable.

Struktur:

```text
src/
└── components/
    └── ui/
        ├── button/
        ├── input/
        ├── select/
        ├── textarea/
        ├── checkbox/
        ├── switch/
        ├── badge/
        ├── card/
        ├── modal/
        ├── dropdown/
        ├── table/
        ├── pagination/
        ├── tooltip/
        ├── skeleton/
        ├── empty-state/
        └── alert/
```

Nama folder dapat disesuaikan dengan standar implementasi, tetapi komponen umum harus memiliki satu sumber implementasi.

### 9.1 Button

Varian:

- Primary.
- Secondary.
- Outline.
- Ghost.
- Danger.

Ukuran:

- Small.
- Medium.
- Large.

Ketentuan:

- Memiliki loading state.
- Memiliki disabled state.
- Memiliki hover dan focus state.
- Tombol aksi berbahaya menggunakan konfirmasi jika berdampak permanen.

### 9.2 Input

Input wajib mendukung:

- Label.
- Placeholder.
- Helper text.
- Error message.
- Disabled state.
- Required indicator.
- Focus state.

Label harus tetap terlihat meskipun input sudah terisi.

Jangan hanya menggunakan placeholder sebagai label.

### 9.3 Card

Card digunakan untuk:

- Statistik dashboard.
- Informasi tournament.
- Informasi tim.
- Match summary.
- Subscription summary.

Gunakan padding dan spacing konsisten.

### 9.4 Badge

Badge digunakan untuk status.

Contoh:

- Draft.
- Published.
- Ongoing.
- Completed.
- Active.
- Expired.
- Suspended.
- Pending.

Jangan menggunakan badge untuk teks panjang.

### 9.5 Modal

Modal digunakan untuk:

- Konfirmasi penghapusan.
- Form singkat.
- Konfirmasi tindakan penting.
- Detail informasi yang tidak memerlukan halaman terpisah.

Modal wajib mendukung:

- Tombol tutup.
- Tombol aksi.
- Loading state.
- Error state.
- Keyboard accessibility.
- Pembatasan scroll background jika diperlukan.

### 9.6 Table

Tabel digunakan untuk data administratif.

Fitur sesuai kebutuhan:

- Search.
- Filter.
- Sorting.
- Pagination.
- Loading state.
- Empty state.
- Row action.

Tabel tidak boleh dipaksakan pada layar kecil jika alternatif card lebih mudah digunakan.

## 10. Dashboard UI

### 10.1 Super Admin Dashboard

Fokus informasi:

- Total organizer.
- Organizer aktif.
- Organizer expired.
- Total tournament.
- Subscription yang akan berakhir.
- Organizer terbaru.
- Aktivitas administratif.

Layout:

```text
Super Admin Dashboard
│
├── Overview Cards
│   ├── Total Organizers
│   ├── Active Organizers
│   ├── Expired Organizers
│   └── Total Tournaments
│
├── Subscription Overview
│
├── Recent Organizers
│
└── Recent Activities
```

### 10.2 Organizer Dashboard

Fokus informasi:

- Total tournament.
- Tournament aktif.
- Total tim.
- Total pemain.
- Pertandingan mendatang.
- Pertandingan selesai.
- Aktivitas tournament.

Layout:

```text
Organizer Dashboard
│
├── Overview Cards
│   ├── Tournaments
│   ├── Teams
│   ├── Players
│   └── Matches
│
├── Active Tournaments
│
├── Upcoming Matches
│
└── Recent Activities
```

Informasi yang ditampilkan harus mengikuti organizer yang sedang aktif.

Jika satu organizer memiliki banyak tournament, sediakan tournament selector atau konteks tournament yang jelas.

## 11. Tournament Management UI

Halaman tournament harus memudahkan pengelolaan beberapa kompetisi.

Informasi card tournament:

- Logo.
- Nama tournament.
- Tahun penyelenggaraan.
- Format kompetisi.
- Jumlah tim.
- Status.
- Tanggal pelaksanaan.

Aksi:

- View.
- Edit.
- Publish.
- Archive.
- Delete jika diizinkan.

Gunakan konfirmasi untuk tindakan yang berdampak besar.

Status tournament harus terlihat jelas.

## 12. Team dan Player UI

### 12.1 Team Management

Tampilkan:

- Logo tim.
- Nama tim.
- Nama manager jika dipublikasikan.
- Jumlah pemain.
- Status pendaftaran.
- Status kompetisi.

Gunakan card atau table sesuai jumlah data.

### 12.2 Player Management

Tampilkan:

- Foto pemain jika tersedia.
- Nama pemain.
- Nomor punggung.
- Posisi.
- Tim.
- Status roster.

Data pribadi tidak boleh ditampilkan di halaman publik kecuali secara khusus diizinkan.

### 12.3 Roster Management

Roster harus menampilkan:

- Jumlah pemain saat ini.
- Batas minimum.
- Batas maksimum.
- Slot tersisa.
- Status registrasi.
- Periode penambahan pemain.

Contoh indikator:

```text
Roster Team A

Registered Players: 18
Minimum Players: 15
Maximum Players: 25

Available Slots: 7
Status: Valid
```

Jangan hanya mengandalkan warna untuk menunjukkan status validasi. Sertakan teks atau icon yang jelas.

## 13. Competition Engine UI

Halaman kompetisi harus mempermudah panitia memahami struktur turnamen.

### 13.1 Group Stage

Tampilkan:

- Daftar grup.
- Tim dalam setiap grup.
- Jumlah pertandingan.
- Klasemen.
- Jadwal pertandingan.

### 13.2 Knockout

Tampilkan bracket pertandingan.

Ketentuan:

- Tim yang lolos terlihat jelas.
- Hasil pertandingan mudah dibaca.
- Status pertandingan terlihat.
- Bracket tetap dapat digunakan di layar kecil.

### 13.3 League

Tampilkan:

- Jadwal.
- Hasil pertandingan.
- Klasemen.
- Statistik kompetisi.

### 13.4 Home & Away

Tampilkan agregat skor jika format tersebut menggunakan agregat.

Pastikan pengguna dapat membedakan leg pertama dan leg kedua.

## 14. Match Center UI

Match Center merupakan salah satu fitur utama TarkamPro.

Tampilan pertandingan harus memberikan informasi yang jelas.

Informasi utama:

- Home team.
- Away team.
- Logo tim.
- Skor.
- Waktu pertandingan.
- Venue.
- Status pertandingan.

Contoh:

```text
+--------------------------------------------+
|              MATCH CENTER                  |
|                                            |
|       TEAM A          TEAM B               |
|          2       -       1                 |
|                                            |
|       90+3'            FT                  |
|                                            |
|          Match Completed                   |
+--------------------------------------------+
```

Fitur tambahan:

- Timeline pertandingan.
- Pencetak gol.
- Kartu kuning.
- Kartu merah.
- Pergantian pemain.
- Daftar susunan pemain.
- DSP resmi.

DSP resmi harus memiliki indikator bahwa dokumen sudah dikonfirmasi dan terkunci.

Jangan memberikan kontrol edit biasa untuk DSP yang sudah resmi.

## 15. Public Tournament UI

Halaman publik merupakan tampilan tournament yang dapat diakses pengunjung.

Karakter visual:

- Lebih berorientasi informasi.
- Branding tournament lebih dominan.
- Navigasi sederhana.
- Responsif.
- Tidak menampilkan elemen administratif.

Navigasi yang dapat digunakan:

- Home.
- Teams.
- Players.
- Schedule.
- Results.
- Standings.
- Statistics.

Menu ditampilkan berdasarkan modul dan data yang tersedia pada tournament.

### 15.1 Public Homepage

Konten utama:

- Logo tournament.
- Nama tournament.
- Banner.
- Informasi pelaksanaan.
- Status kompetisi.
- Pertandingan terbaru.
- Jadwal berikutnya.
- Klasemen ringkas.

### 15.2 Public Match Page

Tampilkan informasi pertandingan yang sudah dipublikasikan.

Jangan menampilkan informasi internal panitia atau data pribadi yang tidak boleh diakses publik.

### 15.3 Public Standings

Tampilkan:

- Posisi.
- Nama tim.
- Main.
- Menang.
- Seri.
- Kalah.
- Gol memasukkan.
- Gol kemasukan.
- Selisih gol.
- Poin.

Pastikan tampilan tabel tetap terbaca pada smartphone.

## 16. Form UX

Semua form harus memiliki pola interaksi yang konsisten.

Ketentuan:

- Gunakan label yang jelas.
- Kelompokkan field berdasarkan konteks.
- Tampilkan validasi di dekat field terkait.
- Berikan pesan error yang mudah dipahami.
- Tampilkan loading saat menyimpan.
- Hindari submit ganda.
- Berikan feedback setelah berhasil.
- Gunakan konfirmasi untuk operasi berisiko.

Gunakan React Hook Form dan Zod sesuai standar tech stack.

Form panjang sebaiknya dibagi menjadi beberapa bagian atau langkah jika dapat meningkatkan pengalaman pengguna.

Jangan membuat form wizard hanya untuk form yang sebenarnya sederhana.

## 17. Feedback dan Interaction States

Setiap komponen interaktif harus memiliki state yang jelas.

### 17.1 Loading

Gunakan:

- Spinner.
- Skeleton.
- Button loading state.

Hindari layar kosong ketika data sedang dimuat.

### 17.2 Empty State

Contoh:

- Belum ada tournament.
- Belum ada tim.
- Belum ada pemain.
- Belum ada pertandingan.
- Belum ada aktivitas.

Empty state harus menjelaskan kondisi dan menyediakan tindakan berikutnya jika relevan.

### 17.3 Error State

Tampilkan pesan yang dapat dimengerti pengguna.

Sediakan tombol retry jika operasi dapat dicoba kembali.

### 17.4 Success Feedback

Gunakan toast atau inline notification untuk memberi informasi bahwa operasi berhasil.

Jangan menampilkan notifikasi sukses sebelum backend benar-benar mengonfirmasi keberhasilan.

### 17.5 Confirmation

Gunakan dialog konfirmasi untuk:

- Menghapus tournament.
- Menghapus tim.
- Menghapus data penting.
- Mengakhiri pertandingan.
- Mengonfirmasi DSP.
- Mengarsipkan kompetisi.

Tindakan permanen harus menjelaskan dampaknya sebelum dikonfirmasi.

## 18. Accessibility

Seluruh antarmuka harus memperhatikan aksesibilitas.

Ketentuan:

- Gunakan semantic HTML.
- Setiap input memiliki label.
- Tombol memiliki nama yang jelas.
- Navigasi dapat digunakan dengan keyboard.
- Focus state terlihat.
- Kontras teks memadai.
- Jangan mengandalkan warna saja.
- Icon-only button memiliki accessible label.
- Modal memiliki pengelolaan fokus yang tepat.

Targetkan praktik aksesibilitas WCAG 2.1 AA sejauh memungkinkan.

## 19. Animation and Motion

Gunakan animasi seperlunya.

Contoh:

- Sidebar transition.
- Dropdown transition.
- Modal fade.
- Button hover.
- Loading indicator.
- Toast notification.
- Card hover ringan.

Ketentuan:

- Animasi tidak boleh menghambat interaksi.
- Hindari animasi berlebihan.
- Hormati preferensi `prefers-reduced-motion`.
- Jangan membuat animasi yang mengganggu pembacaan skor dan statistik.

## 20. Performance Guidelines

- Hindari rendering ulang yang tidak diperlukan.
- Gunakan lazy loading untuk halaman atau modul yang sesuai.
- Optimalkan ukuran gambar.
- Gunakan skeleton untuk loading data.
- Hindari terlalu banyak komponen dalam satu halaman.
- Gunakan pagination untuk dataset besar.
- Jangan mengambil semua data jika hanya sebagian yang dibutuhkan.
- Pisahkan komponen kompleks menjadi komponen kecil.

UI harus tetap responsif meskipun tournament memiliki banyak tim, pemain, dan pertandingan.

## 21. File and Component Organization

Gunakan struktur feature-based sesuai `03-ARCHITECTURE.md`.

Komponen umum:

```text
src/
└── components/
    ├── ui/
    ├── forms/
    └── shared/
```

Komponen khusus modul:

```text
src/
└── features/
    ├── super-admin/
    │   └── components/
    ├── tournaments/
    │   └── components/
    ├── teams/
    │   └── components/
    ├── players/
    │   └── components/
    ├── matches/
    │   └── components/
    └── public-tournament/
        └── components/
```

Aturan ukuran file:

| Jenis File        | Target Panjang |
| ----------------- | -------------: |
| React Component   |  100–200 baris |
| Custom Hook       |   50–150 baris |
| Service           |   50–150 baris |
| Utility           |   30–100 baris |
| Validation Schema |   50–150 baris |

Jika file berkembang terlalu panjang, pecah berdasarkan tanggung jawab.

Jangan membuat satu file dashboard yang memuat seluruh card, tabel, modal, form, dan logika data.

## 22. UI Consistency Rules

Seluruh modul wajib mengikuti aturan:

1. Gunakan design token yang sama.
2. Gunakan komponen UI reusable.
3. Gunakan typography scale yang konsisten.
4. Gunakan spacing scale yang konsisten.
5. Gunakan pola form yang sama.
6. Gunakan status badge dengan aturan warna yang sama.
7. Gunakan loading, error, dan empty state yang konsisten.
8. Gunakan modal dan konfirmasi dengan pola yang sama.
9. Gunakan responsive behavior yang terstandar.
10. Jangan membuat komponen duplikat jika komponen reusable sudah tersedia.

Perubahan pada design system harus mempertimbangkan seluruh modul yang menggunakannya.

## 23. UI/UX Testing Checklist

### Visual Consistency

- [ ] Warna sesuai design tokens.
- [ ] Typography konsisten.
- [ ] Spacing konsisten.
- [ ] Icon menggunakan Lucide React.
- [ ] Card dan button memiliki gaya konsisten.

### Responsive

- [ ] Layout mobile berfungsi.
- [ ] Layout tablet berfungsi.
- [ ] Layout desktop berfungsi.
- [ ] Tidak ada horizontal overflow yang tidak disengaja.
- [ ] Tabel memiliki alternatif tampilan jika diperlukan.
- [ ] Modal tetap nyaman digunakan pada layar kecil.

### Interaction

- [ ] Button memiliki loading state.
- [ ] Form memiliki validasi.
- [ ] Empty state tersedia.
- [ ] Error state tersedia.
- [ ] Success feedback benar.
- [ ] Confirmation tersedia untuk tindakan berisiko.

### Accessibility

- [ ] Semantic HTML digunakan.
- [ ] Input memiliki label.
- [ ] Focus state terlihat.
- [ ] Keyboard navigation berfungsi.
- [ ] Kontras teks memadai.
- [ ] Icon-only button memiliki accessible label.

## 24. Aturan untuk AI Coding Agent

AI agent yang mengembangkan UI TarkamPro wajib:

1. Membaca `00-PROJECT-MASTER.md`.
2. Membaca dokumen modul yang sedang dikerjakan.
3. Membaca dokumen ini sebelum membuat komponen visual baru.
4. Memeriksa komponen reusable yang sudah tersedia.
5. Menggunakan design token yang sudah ditetapkan.
6. Menghindari pembuatan komponen duplikat.
7. Memecah file yang terlalu panjang berdasarkan tanggung jawab.
8. Tidak mengubah design system global tanpa memeriksa dampaknya.
9. Menguji tampilan pada mobile, tablet, dan desktop.
10. Memastikan loading, error, empty, dan success state tersedia.
11. Memeriksa aksesibilitas dasar.
12. Memperbarui dokumentasi jika ada perubahan standar UI.

AI agent tidak perlu membaca seluruh source code setiap kali mengerjakan satu halaman.

Cukup periksa:

- Dokumen master.
- Dokumen modul terkait.
- Design system.
- Komponen reusable yang digunakan.
- File halaman dan dependency langsung yang relevan.

Jika kebutuhan desain belum ditentukan, ikuti design system ini dan jangan membuat standar visual baru tanpa alasan.

## 25. Definition of Done

Implementasi UI/UX dinyatakan selesai apabila:

- Identitas visual TarkamPro konsisten.
- Dashboard Super Admin dan Organizer mengikuti layout standar.
- Komponen umum reusable.
- Halaman responsif.
- Form memiliki validasi dan feedback.
- Loading, error, dan empty state tersedia.
- Aksesibilitas dasar diterapkan.
- Tidak ada file komponen yang membesar tanpa alasan.
- Tampilan diuji pada beberapa ukuran layar.
- Dokumentasi dan changelog diperbarui.

---

**Dokumen terkait:**

- `00-PROJECT-MASTER.md`
- `02-TECH-STACK.md`
- `03-ARCHITECTURE.md`
- `04-CODING-STANDARDS.md`
- `09-ROUTING-AND-PUBLIC-PAGES.md`
- `15-SUPER-ADMIN-MODULE.md`
- `16-ORGANIZER-MODULE.md`
- `17-PUBLIC-TOURNAMENT-MODULE.md`
- `23-CHANGELOG.md`

**Catatan:** Dokumen ini merupakan standar visual utama TarkamPro. Semua halaman dan komponen baru harus mengikuti design system ini agar pengalaman pengguna tetap konsisten.
