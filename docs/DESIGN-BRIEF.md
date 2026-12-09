# Website Hasan Fikri — Spesifikasi UI/UX

Versi desain: 9 Des 2026 · Canvas: "Website Hasan Fikri — UI/UX Design" (5 artboard)
Status: diterapkan di repo ini (branch `redesign-ui-ux`, 9 Des 2026). Penyimpangan kecil dari spesifikasi dicatat di §8.

---

## 1. Tujuan

Satu website untuk dua jenis pengunjung, tanpa saling campur:

| Pengunjung | Yang dicari | Diarahkan ke |
|---|---|---|
| Calon klien freelance | Bukti hasil, jasa, tarif, cara kontak | `/tracking` atau `/ads` |
| Perekrut / perusahaan (full-time) | Pengalaman, kepemimpinan, CV yang cocok | `/leader` |

Prinsip:
- Beranda adalah **pintu**: pengunjung memilih jalur dalam satu layar.
- **Freelance dan full-time terpisah.** Tarif hanya muncul di jalur freelance. Halaman `/leader` dan CV tidak pernah menampilkan tarif.
- Setiap angka ditampilkan bersama **periode dan sumbernya**.
- Dua bahasa (EN default, ID opsional), sama di semua halaman.

---

## 2. Sitemap

```
/                 Beranda (pintu)
├─ /tracking      Freelance · Tracking & Measurement   → P1 + R1
├─ /ads           Freelance · Performance Ads (+ CRO)  → P2 + R2
├─ /leader        Full-time · Brand, GTM & Full-Stack  → P3 + C1/C2/C3 + sertifikat
└─ /work/:slug    Arsip studi kasus lama (dipertahankan)
```

### Redirect dari URL lama

| URL lama | URL baru |
|---|---|
| `/tracking-analytics` | `/tracking` |
| `/paid-social` | `/ads` |
| `/cro` | `/ads` (CRO jadi bagian halaman Ads) |
| `/brand-marketing` | `/leader` |
| `/certifications` | `/leader#certificates` |

### Dokumen yang diunduh

PDF di-host di website sendiri (misalnya `/docs/...`), tidak lagi lewat satu folder Drive.

| Halaman | Dokumen |
|---|---|
| `/tracking` | P1 Portfolio Tracking & Measurement (PDF, 12 hlm) · R1 Resume Freelance Tracking (PDF, 1 hlm) |
| `/ads` | P2 Portfolio Performance Ads (PDF, 10 hlm) · R2 Resume Freelance Paid Ads (PDF, 1 hlm) |
| `/leader` | P3 Portfolio Brand, GTM & Full-Stack Leader (PDF, 10 hlm) · C1, C2, C3 (PDF + DOCX, ATS, 2 hlm) |

---

## 3. Sistem visual

### Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| Cobalt | `#2448E0` | Warna utama, tombol primer, band bukti, footer freelance |
| Cobalt gelap | `#1B36AD` | Link, angka tarif |
| Lime | `#C9F25B` | Aksen di latar gelap (label, tombol WhatsApp) |
| Ink | `#0E1116` | Teks utama, kartu gelap, latar hero `/leader` |
| Teks sekunder | `#2B3038` | Paragraf |
| Teks redup | `#6B717C` | Caption, catatan sumber |
| Garis | `#DCDFE6` / `#E6E8EE` | Border kartu, pemisah |
| Latar abu | `#F5F6F9` | Section layanan, kotak CV |
| Paper | `#F5F3EE` | Cadangan (selaras dokumen porto) |

Label status studi kasus:

| Label | Latar | Teks |
|---|---|---|
| Client | `#E3F2EA` | `#1E7D52` |
| QA results / QA traffic | `#FBE9DC` | `#B85A17` |
| Own project | `#E6EBFC` | `#1B36AD` |

### Tipografi

- Judul: **Space Grotesk** 600–700, letter-spacing −0.02 sampai −0.03em
- Teks: **Inter** 400–700
- Skala desktop: H1 58–64px · H2 36px · angka statistik 32–40px · lead 18px · body 15–16px · caption 12–13px
- Skala HP: H1 40px · H2 26–30px, sisanya sama
- Eyebrow (label kecil di atas judul): 12px, bold, uppercase, letter-spacing 0.14–0.16em, warna cobalt (atau lime di latar gelap)

### Elemen khas

- **Sobekan kertas (torn paper):** SVG di antara hero putih dan band bukti biru, sama dengan cover porto P1–P3.
- **Foto:** foto setengah badan kemeja putih, background sudah dihapus (cutout). Dipakai di Beranda dan `/leader` saja.
- **Screenshot bukti:** border 1px, radius 12px, selalu dengan caption sumber + tanggal.

### Layout

- Lebar konten maksimum 1240px, padding samping 32px (HP: 20px).
- Grid kartu `auto-fit` dengan minimum 270–340px (HP: 260px), jadi otomatis 1 kolom di HP.
- Radius: tombol 8–10px, kartu 14–16px, pill 20–30px.

---

## 4. Komponen bersama

### Header (sticky, semua halaman)
- Kiri: titik cobalt + "Hasan Fikri" → Beranda.
- Beranda: nav `Freelance: Tracking · Meta Ads | Full-time: Brand & GTM Leader`.
- Halaman dalam: link "← Home" + tombol CTA halaman itu.
- Toggle **EN | ID** (pill, yang aktif berlatar Ink).

### Toggle bahasa
- Default EN. Pilihan disimpan per pengunjung (localStorage di implementasi).
- Semua judul, lead, CTA dan label ikut berganti. Nama layanan teknis (GTM, GA4, CAPI) tetap Inggris.

### Kartu studi kasus
Label status → angka utama → arti angka → nama kasus → periode + sumber.

### Tombol unduh
Kartu dengan border cobalt: nama dokumen, format + jumlah halaman, "↓ PDF".

### Footer
- Freelance: latar cobalt, kalimat penutup, tombol WhatsApp (lime) + Email + kembali ke Beranda.
- `/leader`: latar Ink, isi sama.
- Kontak: WhatsApp +62 895 330 305 975 · hasan.cakrawala@gmail.com · LinkedIn · Tangerang Selatan, WIB (UTC+7).

---

## 5. Halaman

### 5.1 Beranda `/`

1. **Header** dengan nav dua jalur + toggle bahasa.
2. **Hero** (kiri teks, kanan foto cutout)
   - Eyebrow: Brand · Performance · Tracking
   - H1 EN: "Marketing that can be *planned, measured and repeated.*"
   - H1 ID: "Marketing yang bisa *direncanakan, diukur, dan diulang.*"
   - Lead: perkenalan singkat + "Pilih pintu yang sesuai kebutuhan Anda."
   - Dua tombol pintu: Freelance → `#freelance`, Full-time → `#fulltime`.
3. **Sobekan kertas → band bukti biru**, 4 angka:
   - +50% revenue YoY, 3 unit bisnis (Rawdee, 2025–2026)
   - −56% cost per lead (A1, 72 jam pertama, Okt 2026)
   - 2.1× click ID coverage (T1, Okt 2026)
   - 20→60%+ occupancy glamping (2023–2025)
4. **Section Freelance**: 2 kartu besar dengan screenshot
   - Tracking & Measurement → `/tracking` · chip: Porto P1, Resume R1, from $400
   - Performance Ads → `/ads` · chip: Porto P2, Resume R2, $650/month
5. **Section Full-time**: 1 kartu gelap lebar → `/leader` · chip: Porto P3, CV Full Stack, CV Ads Specialist, CV Brand & GTM · gambar LP The Little Joy Box.
6. **Footer** kontak.

Catatan: Beranda tidak memuat file CV. Tarif hanya sebagai chip "mulai dari" di kartu freelance.

### 5.2 Freelance · Tracking `/tracking`

1. **Hero**: eyebrow "Freelance · Tracking & Measurement"
   - H1 EN: "Your ads may be learning from sales that *never happened.*"
   - H1 ID: "Iklan Anda mungkin belajar dari penjualan yang *tidak pernah terjadi.*"
   - CTA: Book a tracking audit (→ `#rates`) · Download portfolio (→ `#downloads`)
   - Kartu gelap Case 01 Rawdee Glamping: 5 → 0 ad set Purchase palsu · 2.1× click ID (45.5% → 94.6%) · +12.5% Lead dari CAPI · 100% dedup. Catatan: Meta Events Manager, awal Okt 2026, kualitas pengukuran bukan penjualan, EMQ 6.1/10 (target 8+).
2. **Enam layanan** (grid, garis atas tebal): first-party data · CAPI + dedup · offline conversion · audit · GTM & GA4 build · Looker Studio.
   - Kotak "Honest scope": CAPI lewat integrasi Meta dari container GTM client-side; server-side GTM belum ditawarkan.
3. **Studi kasus** (4 kartu): Rawdee Glamping (Client) · Work From Kebun (QA results, Nov 2026) · Tanah Ciapus (Own project, 10–16 Nov 2026) · The Little Joy Box (QA traffic, 26 Nov – 3 Des 2026).
   - 2 screenshot bukti: Events Manager 94.59% · Test Events "Deduplicated" 16 Nov 2026.
4. **Tarif** `#rates`: Audit + fix 1 situs $400 · Full GTM build from $900 · CRO sprint $600 · $25/jam. Catatan: tarif perkenalan, ditinjau setelah 3 bulan.
5. **Unduhan** `#downloads`: P1 + R1.
6. **Footer** cobalt: "Tracking that tells the truth."

### 5.3 Freelance · Ads `/ads`

1. **Hero**: eyebrow "Freelance · Performance Ads"
   - H1 EN: "Fewer campaigns. *Cheaper leads.*" · ID: "Campaign lebih sedikit. *Lead lebih murah.*"
   - Kartu gelap Case A1: 34 → 3 campaign · −56% CPL · 3.7× klik → chat WA (1.25% → 4.65%) · 2.1× konversi LP (A2). Catatan: A1 72 jam pertama 6–8 Okt 2026, akun masih learning; A2 5–30 Okt vs 1–15 Nov 2026, uang ditampilkan sebagai index atas permintaan klien.
2. **Yang termasuk dalam retainer** (6): restruktur akun · sistem tes kreatif · kualitas lead ke WhatsApp · CRO landing page · model KPI · laporan mingguan.
3. **Studi kasus** (3 kartu): A1 restruktur (−56%) · A2 weekend-stay + CRO (CPL index −38%, lead/hari +71%) · CRO Tanah Ciapus (4.9× chat/minggu, 21 → 102, own project). Screenshot Ads Manager setelah restruktur.
4. **Tarif**: Retainer $650/bulan per akun · $18/jam · CRO sprint $600 · Audit tracking $400. Catatan: tarif perkenalan; ad spend dibayar klien terpisah.
5. **Unduhan**: P2 + R2.
6. **Footer** cobalt: "Ads that learn from real buyers."

### 5.4 Full-time · Leader `/leader`

1. **Hero gelap** (Ink) dengan foto cutout di kanan
   - Eyebrow lime: "Full-time · Brand, GTM & Full-Stack Marketing Leader"
   - H1 EN: "Brand strategy and performance, *run by one person.*" · ID: "Strategi brand dan performance, *dipegang satu orang.*"
   - CTA: Pick a CV (→ `#cv`) · Download portfolio.
2. **Band statistik cobalt** (4): +50% revenue YoY · +70% ROMI · 20 → 60%+ occupancy · Google Reviews 4.5 → 4.9.
3. **Pengalaman** (timeline 5 baris): Freelance (Jun 2026–kini) · Brand & Marketing Manager Rawdee (Jan 2025–Jun 2026) · Head of Trip & Glamping (Mar 2023–Jan 2025) · Freelance Consultant (Jul 2022–Feb 2023) · Marketing Executive PT Indo Bumi Lavanaa (Jan 2021–Jun 2022).
4. **Bukti visual**: LP The Little Joy Box · sertifikat Bisa Bikin Brand.
5. **Pemilih CV** `#cv` (interaksi utama halaman ini)
   - 3 tombol pill: C1 Full-Stack Marketer · C2 Ads Specialist · C3 Brand / GTM.
   - Klik → panel di bawah berganti: kode, judul CV, untuk peran apa, tombol ↓ PDF dan ↓ DOCX.
   - Catatan: ATS-friendly, 2 halaman. Tanpa tarif.
6. **Sertifikat** `#certificates` (5 kartu): Bisa Bikin Brand · FSDM Belajarlagi · FSDM SBDM · Social Media Marketing (Mekari) · Basic Concept of Marketing Management (Mekari).
7. **Unduhan**: P3.
8. **Footer** Ink: "Open to full-time remote roles."

### 5.5 Versi HP (lebar 390)

Isi dan urutan sama dengan desktop. Perubahan:
- Semua baris jadi 1 kolom (foto pindah ke bawah teks hero).
- H1 64 → 40px, angka statistik 40 → 30px.
- Padding samping 32 → 20px.
- Nav header membungkus ke baris kedua.

---

## 6. Aturan konten

- Tidak ada angka tanpa periode dan sumber.
- Label wajib: WFC dan The Little Joy Box = **QA**, Tanah Ciapus = **Own project**.
- A2: uang hanya sebagai **index**, tidak dikonversi ke Rupiah.
- Monthly Report hanya persentase. Angka Rp187,84 jt tidak boleh muncul di mana pun.
- Tarif hanya di `/tracking`, `/ads` dan chip "mulai dari" di Beranda. Tidak pernah di `/leader` atau di CV.
- Server-side GTM ditulis sebagai belum ditawarkan.

---

## 7. Catatan implementasi (untuk tahap berikutnya)

- Repo: `hasancakrawala` (TanStack Start, dibuat di Lovable; deploy Vercel + GitHub Pages).
- Data dipisah per halaman, misalnya `src/data/pages/{tracking,ads,leader}.ts` dengan teks `{ en, id }`, menggantikan `roles.ts` dan `cv-links.ts`.
- PDF/DOCX disimpan di `public/docs/`.
- Redirect URL lama ditambahkan di konfigurasi router dan `vercel.json`.
- `docs/DESIGN-BRIEF.md` (gaya terracotta) diganti dengan dokumen ini.

---

## 8. Penyimpangan dari spesifikasi (implementasi 9 Des 2026)

- **Foto hero:** foto cutout kemeja putih belum ada di repo. Sementara masih memakai `src/assets/hasan-profile.webp` (kemeja kotak). Ganti di `src/data/site-images.ts`.
- **Bukti dedup di `/tracking`:** screenshot Test Events "Deduplicated" 16 Nov 2026 (Tanah Ciapus) belum ada. Sementara memakai Deduplication keys Events Manager Rawdee, 8 Okt 2026, dengan caption sesuai sumber aslinya.
- **Screenshot Ads Manager (A1):** kolom bernilai Rupiah (cost per result, budget, amount spent, CPM, CPC) di-blur atas permintaan user.
- **Gambar LP The Little Joy Box:** memakai screenshot versi HP (1 Des 2026).
- **DOCX CV:** belum tersedia. Tombol ↓ DOCX hanya muncul kalau `docx` diisi di `src/data/site.ts`.
- **Warna teks label status** sedikit digelapkan (`#196B46`, `#9A4A12`) supaya label 11px lolos kontras WCAG AA.
- **Kartu studi kasus** yang punya halaman arsip menautkan ke `/work/:slug`. Tanah Ciapus dan The Little Joy Box belum punya halaman arsip, jadi kartunya tidak bisa diklik.
- **Isi arsip `/work/:slug`** tetap dalam Bahasa Indonesia dan tidak ikut toggle bahasa.
