import type { Stat } from "./types";

export const HOME = {
  eyebrow: "Brand · Performance · Tracking",
  h1: {
    a: { en: "Marketing that can be", id: "Marketing yang bisa" },
    b: { en: "planned, measured and repeated.", id: "direncanakan, diukur, dan diulang." },
  },
  lede: {
    en: "I'm Muhammad Hasan Fikri, a brand-and-performance marketer from Indonesia. I build the tracking, the ad account and the brand on one system. Pick the door that fits what you need.",
    id: "Saya Muhammad Hasan Fikri, marketer brand dan performance dari Indonesia. Saya membangun tracking, akun iklan, dan brand dalam satu sistem. Pilih pintu yang sesuai kebutuhan Anda.",
  },
  door1: { en: "Hire me for a project", id: "Pakai jasa saya (project)" },
  door2: { en: "Hire me full-time", id: "Rekrut saya (full-time)" },
  proofLabel: { en: "Proof · selected results", id: "Bukti · hasil terpilih" },
  proof: [
    {
      k: "+50%",
      l: {
        en: "revenue across 3 business units, YoY (Rawdee, as Brand & Marketing Manager, 2025–26)",
        id: "revenue 3 unit bisnis, YoY (Rawdee, sebagai Brand & Marketing Manager, 2025–26)",
      },
    },
    {
      k: "−56%",
      l: {
        en: "cost per lead after a Meta Ads rebuild (case A1, first 72 hours, Oct 2026, still learning)",
        id: "cost per lead setelah rebuild Meta Ads (kasus A1, 72 jam pertama, Okt 2026, masih learning)",
      },
    },
    {
      k: "2.1×",
      l: {
        en: "ad clicks matched after a tracking rebuild, 45.5% → 94.6% (case T1, Meta Events Manager, Oct 2026)",
        id: "klik iklan yang tercocokkan setelah rebuild tracking, 45,5% → 94,6% (kasus T1, Meta Events Manager, Okt 2026)",
      },
    },
    {
      k: "20→60%+",
      l: {
        en: "glamping occupancy, from about 20% (as Head of Glamping, 2023–25)",
        id: "okupansi glamping, dari sekitar 20% (sebagai Head of Glamping, 2023–25)",
      },
    },
  ] satisfies Stat[],
  proofNote: {
    en: "Every figure on this site carries its period and source. QA-only and own-project work is labelled as such.",
    id: "Setiap angka di situs ini disertai periode dan sumbernya. Pekerjaan tahap QA dan proyek milik sendiri diberi label.",
  },
  freelance: {
    eyebrow: "Freelance",
    title: { en: "Hire me for a project", id: "Pakai jasa saya untuk project" },
    tracking: {
      label: "Tracking & Measurement",
      title: { en: "Tracking that tells the truth", id: "Tracking yang jujur" },
      body: "GTM · GA4 · Meta Pixel + Conversions API · Looker Studio",
      chips: [
        { en: "Portfolio P1", id: "Portofolio P1" },
        { en: "Resume R1", id: "Resume R1" },
      ],
      price: { en: "Audit from $400", id: "Audit mulai $400" },
    },
    ads: {
      label: "Performance Ads",
      title: {
        en: "Same budget, lower cost per lead",
        id: "Budget sama, cost per lead lebih rendah",
      },
      body: "Meta Ads · KPI & budget math · creative testing · landing page CRO",
      chips: [
        { en: "Portfolio P2", id: "Portofolio P2" },
        { en: "Resume R2", id: "Resume R2" },
      ],
      price: { en: "$650 / month", id: "$650 / bulan" },
    },
  },
  fulltime: {
    eyebrow: "Full-time",
    title: { en: "Hire me for your team", id: "Rekrut saya ke tim Anda" },
    label: "Brand, GTM & Full-Stack Leader",
    cardTitle: {
      en: "Brand, go-to-market and performance, run as one system",
      id: "Brand, go-to-market, dan performance dalam satu sistem",
    },
    body: {
      en: "5+ years across hospitality, F&B, retail and agribusiness export. Led 3 brands, teams of 5 and 11, and about IDR 100M a month in ad spend. Choose the CV that fits your role.",
      id: "5+ tahun di hospitality, F&B, retail, dan ekspor agribisnis. Memimpin 3 brand, tim 5 dan 11 orang, dan budget iklan sekitar Rp100 jt per bulan. Pilih CV yang sesuai posisi Anda.",
    },
    chips: [
      { en: "Portfolio P3", id: "Portofolio P3" },
      { en: "CV Full Stack", id: "CV Full Stack" },
      { en: "CV Ads Specialist", id: "CV Ads Specialist" },
      { en: "CV Brand & GTM", id: "CV Brand & GTM" },
    ],
  },
  footer: {
    en: "Let’s talk about what you need measured.",
    id: "Mari bicara soal apa yang perlu Anda ukur.",
  },
};
