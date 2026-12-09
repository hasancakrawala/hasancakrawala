import adsManagerAfter from "@/assets/proof/ads-manager-after.jpg";
import { DOCS } from "@/data/site";
import type { CaseCardData, HeroCase, Proof, Rate, Service } from "./types";

export const ADS = {
  meta: {
    title: "Performance Ads (freelance) — Muhammad Hasan Fikri",
    description:
      "Freelance Meta Ads management: account restructure, creative testing, WhatsApp lead quality and landing page CRO. Retainer $650 a month per account.",
  },
  cta: { en: "Book an ads audit", id: "Pesan audit iklan" },
  download: { en: "Download portfolio", id: "Unduh portofolio" },
  eyebrow: "Freelance · Performance Ads",
  h1: {
    a: { en: "Fewer campaigns.", id: "Campaign lebih sedikit." },
    b: { en: "Cheaper leads.", id: "Lead lebih murah." },
  },
  lede: {
    en: "I restructure Meta Ads accounts around a clean signal, then fix the landing page so the same ads bring more WhatsApp chats.",
    id: "Saya merestruktur akun Meta Ads di atas sinyal yang bersih, lalu memperbaiki landing page supaya iklan yang sama menghasilkan lebih banyak chat WhatsApp.",
  },
  heroCase: {
    label: "Case A1 · Rawdee Glamping",
    stats: [
      {
        k: "34 → 3",
        l: { en: "campaigns, 2 themes + 1 test lab", id: "campaign, 2 tema + 1 test lab" },
      },
      {
        k: "−56%",
        l: { en: "cost per lead vs the old setup", id: "cost per lead dibanding setup lama" },
      },
      {
        k: "3.7×",
        l: {
          en: "link click → WhatsApp chat, 1.25% → 4.65%",
          id: "link click → chat WhatsApp, 1,25% → 4,65%",
        },
      },
      {
        k: "2.1×",
        l: { en: "LP conversion after CRO (case A2)", id: "konversi LP setelah CRO (kasus A2)" },
      },
    ],
    note: {
      en: "A1: first 72 hours, 6–8 Oct 2026, account still learning. A2: 5–30 Oct vs 1–15 Nov 2026, money shown as an index at the client's request.",
      id: "A1: 72 jam pertama, 6–8 Okt 2026, akun masih learning. A2: 5–30 Okt vs 1–15 Nov 2026, uang ditampilkan sebagai index atas permintaan klien.",
    },
  } satisfies HeroCase,
  servicesTitle: { en: "What a retainer covers", id: "Yang termasuk dalam retainer" },
  services: [
    {
      title: { en: "Account restructure", id: "Restruktur akun" },
      body: {
        en: "Consolidate scattered campaigns into a few CBO themes plus one test lab with its own budget.",
        id: "Menyatukan campaign yang tercecer jadi beberapa tema CBO plus satu test lab dengan budget sendiri.",
      },
    },
    {
      title: { en: "Creative testing system", id: "Sistem tes kreatif" },
      body: {
        en: "Naming, hypotheses and a weekly test cadence, so winners are found on purpose.",
        id: "Penamaan, hipotesis, dan ritme tes mingguan, supaya pemenang ditemukan dengan sengaja.",
      },
    },
    {
      title: { en: "Lead quality to WhatsApp", id: "Kualitas lead ke WhatsApp" },
      body: {
        en: "Ref codes and pre-chat questions so sales can see which ad brought which booking.",
        id: "Kode ref dan pertanyaan pra-chat supaya tim sales tahu iklan mana yang membawa booking mana.",
      },
    },
    {
      title: { en: "Landing page CRO", id: "CRO landing page" },
      body: {
        en: "Facts first, objections answered, one clear next step. Same ads, more chats.",
        id: "Fakta di depan, keberatan dijawab, satu langkah lanjut yang jelas. Iklan sama, chat lebih banyak.",
      },
    },
    {
      title: { en: "KPI model", id: "Model KPI" },
      body: {
        en: "Budget → leads → bookings → ROAS, written down before launch and checked weekly.",
        id: "Budget → lead → booking → ROAS, ditulis sebelum launch dan dicek tiap minggu.",
      },
    },
    {
      title: { en: "Weekly reporting", id: "Laporan mingguan" },
      body: {
        en: "One page: spend, cost per lead, what changed and what is next.",
        id: "Satu halaman: spend, cost per lead, apa yang berubah, dan langkah berikutnya.",
      },
    },
  ] satisfies Service[],
  casesTitle: { en: "Case studies", id: "Studi kasus" },
  cases: [
    {
      tag: "client",
      k: "−56%",
      l: { en: "cost per lead, 34 → 3 campaigns", id: "cost per lead, 34 → 3 campaign" },
      name: "A1 · Rawdee Glamping restructure",
      meta: {
        en: "6–8 Oct 2026 · first 72 hours, learning",
        id: "6–8 Okt 2026 · 72 jam pertama, learning",
      },
      slug: "meta-ads-performance",
    },
    {
      tag: "client",
      k: "−38%",
      l: { en: "CPL index, lead/day +71%", id: "index CPL, lead/hari +71%" },
      name: { en: "A2 · Weekend-stay ads + CRO", id: "A2 · Iklan weekend-stay + CRO" },
      meta: { en: "Oct vs Nov 2026 · money as index", id: "Okt vs Nov 2026 · uang sebagai index" },
      slug: "cro-landing-page",
    },
    {
      tag: "own",
      k: "4.9×",
      l: { en: "WhatsApp chats per week, 21 → 102", id: "chat WhatsApp per minggu, 21 → 102" },
      name: "CRO · Tanah Ciapus landing page",
      meta: {
        en: "17–23 Nov vs 26 Nov – 2 Dec 2026 · admin log",
        id: "17–23 Nov vs 26 Nov – 2 Des 2026 · log admin",
      },
    },
  ] satisfies CaseCardData[],
  proofs: [
    {
      src: adsManagerAfter,
      width: 2200,
      height: 292,
      alt: {
        en: "Meta Ads Manager campaign table after the restructure",
        id: "Tabel campaign Meta Ads Manager setelah restruktur",
      },
      caption: {
        en: "Proof · Meta Ads Manager after the restructure, Rawdee Glamping, 9 Oct 2026 · amounts blurred",
        id: "Bukti · Meta Ads Manager setelah restruktur, Rawdee Glamping, 9 Okt 2026 · nominal di-blur",
      },
    },
  ] satisfies Proof[],
  ratesTitle: { en: "Fix the signal, then scale.", id: "Benahi sinyal, baru scale." },
  ratesBody: {
    en: "Every engagement starts with a tracking check, so the budget optimises toward real leads, not noise.",
    id: "Setiap kerja sama dimulai dengan cek tracking, supaya budget mengoptimasi ke lead nyata, bukan noise.",
  },
  rates: [
    {
      service: {
        en: "Meta Ads management retainer, per ad account",
        id: "Retainer pengelolaan Meta Ads, per akun iklan",
      },
      rate: { en: "$650 / month", id: "$650 / bulan" },
    },
    {
      service: {
        en: "Hourly ads work (audit, setup, review)",
        id: "Pekerjaan iklan per jam (audit, setup, review)",
      },
      rate: { en: "$18 / hour", id: "$18 / jam" },
    },
    {
      service: {
        en: "CRO sprint, 1 landing page, 7 days",
        id: "Sprint CRO, 1 landing page, 7 hari",
      },
      rate: { en: "$600", id: "$600" },
    },
    {
      service: {
        en: "Tracking audit + fix before scaling spend",
        id: "Audit + perbaikan tracking sebelum menaikkan spend",
      },
      rate: { en: "$400", id: "$400" },
    },
  ] satisfies Rate[],
  ratesNote: {
    en: "Introductory rates, reviewed after three months. Ad spend is paid by the client, separately.",
    id: "Tarif perkenalan, ditinjau setelah tiga bulan. Ad spend dibayar klien secara terpisah.",
  },
  downloads: [DOCS.P2, DOCS.R2],
  footer: { en: "Ads that learn from real buyers.", id: "Iklan yang belajar dari pembeli nyata." },
};
