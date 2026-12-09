import littleJoyBoxLp from "@/assets/proof/little-joy-box-lp.jpg";
import bisaBikinBrand from "@/assets/certifications/bisa-bikin-brand.webp";
import fsdmBelajarlagi from "@/assets/certifications/fsdm-belajarlagi.webp";
import mekariBasicMarketing from "@/assets/certifications/mekari-basic-marketing.webp";
import mekariSocialMedia from "@/assets/certifications/mekari-social-media.webp";
import sbdmFullstack from "@/assets/certifications/sbdm-fullstack.webp";
import { DOCS, type DocFile } from "@/data/site";
import type { L } from "@/lib/i18n";
import type { Proof, Stat } from "./types";

// No rates anywhere on this page or in the documents it links (P3, C1–C3).
export const LEADER = {
  meta: {
    title: "Brand, GTM & Full-Stack Marketing Leader — Muhammad Hasan Fikri",
    description:
      "Brand & Marketing Manager who led three business units: +50% revenue YoY, +70% ROMI. Three ATS-friendly CVs: Full-Stack Marketer, Ads Specialist, Brand / GTM.",
  },
  cta: { en: "Pick a CV", id: "Pilih CV" },
  download: { en: "Download portfolio", id: "Unduh portofolio" },
  eyebrow: "Full-time · Brand, GTM & Full-Stack Marketing Leader",
  h1: {
    a: { en: "Brand strategy and performance,", id: "Strategi brand dan performance," },
    b: { en: "run by one person.", id: "dipegang satu orang." },
  },
  lede: {
    en: "Brand & Marketing Manager who led three business units and a team of five, built the brand architecture, and still sets up the ads and tracking by hand.",
    id: "Brand & Marketing Manager yang memimpin tiga unit bisnis dan tim lima orang, membangun brand architecture, dan tetap memasang iklan serta tracking sendiri.",
  },
  stats: [
    {
      k: "+50%",
      l: { en: "revenue YoY across 3 business units", id: "revenue YoY di 3 unit bisnis" },
      m: { en: "Rawdee Corporation, 2025–2026", id: "Rawdee Corporation, 2025–2026" },
    },
    {
      k: "+70%",
      l: { en: "return on marketing investment", id: "return on marketing investment (ROMI)" },
      m: { en: "Rawdee Corporation, 2025–2026", id: "Rawdee Corporation, 2025–2026" },
    },
    {
      k: "20 → 60%+",
      l: { en: "glamping occupancy", id: "okupansi glamping" },
      m: { en: "Head of Trip & Glamping, 2023–2025", id: "Head of Trip & Glamping, 2023–2025" },
    },
    {
      k: "4.5 → 4.9",
      l: { en: "Google Reviews rating", id: "rating Google Reviews" },
      m: { en: "Rawdee Glamping, 2023–2025", id: "Rawdee Glamping, 2023–2025" },
    },
  ] satisfies Stat[],
  experienceTitle: { en: "Experience", id: "Pengalaman" },
  experience: [
    {
      when: { en: "Jun 2026 – now", id: "Jun 2026 – sekarang" },
      title: {
        en: "Freelance Performance Marketing & Tracking Specialist",
        id: "Freelance Performance Marketing & Tracking Specialist",
      },
      body: {
        en: "Meta and Google Ads, GTM, GA4 and Meta Pixel + CAPI audits and builds, SEO and content strategy.",
        id: "Meta dan Google Ads, audit dan build GTM, GA4, serta Meta Pixel + CAPI, SEO, dan strategi konten.",
      },
    },
    {
      when: { en: "Jan 2025 – Jun 2026", id: "Jan 2025 – Jun 2026" },
      title: {
        en: "Brand & Marketing Manager · Rawdee Corporation",
        id: "Brand & Marketing Manager · Rawdee Corporation",
      },
      body: {
        en: "Led a team of 5 across glamping, coffee house and roastery. Built a 3-brand architecture and cross-division tracking. Revenue +50% YoY, ROMI +70%.",
        id: "Memimpin tim 5 orang di glamping, coffee house, dan roastery. Membangun arsitektur 3 brand dan tracking lintas divisi. Revenue +50% YoY, ROMI +70%.",
      },
    },
    {
      when: { en: "Mar 2023 – Jan 2025", id: "Mar 2023 – Jan 2025" },
      title: {
        en: "Head of Trip & Glamping Division · Rawdee Corporation",
        id: "Head of Trip & Glamping Division · Rawdee Corporation",
      },
      body: {
        en: "Team of 11. Profitable within 3 months, occupancy about 20% to 60%+, sales +100%, OTA distribution on 5 platforms. Employee of the Year 2024.",
        id: "Tim 11 orang. Profit dalam 3 bulan, okupansi dari sekitar 20% ke 60%+, penjualan +100%, distribusi OTA di 5 platform. Employee of the Year 2024.",
      },
    },
    {
      when: { en: "Jul 2022 – Feb 2023", id: "Jul 2022 – Feb 2023" },
      title: {
        en: "Freelance Performance Marketing Consultant",
        id: "Freelance Performance Marketing Consultant",
      },
      body: {
        en: "Meta and Google Ads, marketplace growth, SEO and organic growth for small businesses.",
        id: "Meta dan Google Ads, pertumbuhan marketplace, SEO, dan pertumbuhan organik untuk bisnis kecil.",
      },
    },
    {
      when: { en: "Jan 2021 – Jun 2022", id: "Jan 2021 – Jun 2022" },
      title: {
        en: "Marketing Executive · PT Indo Bumi Lavanaa",
        id: "Marketing Executive · PT Indo Bumi Lavanaa",
      },
      body: {
        en: "Opened the Middle East export market and closed the first sale there. Monthly inquiries +10–15% on average.",
        id: "Membuka pasar ekspor Timur Tengah dan menutup penjualan pertama di sana. Inquiry bulanan rata-rata +10–15%.",
      },
    },
  ] satisfies { when: L; title: L; body: L }[],
  proofs: [
    {
      src: littleJoyBoxLp,
      width: 1299,
      height: 1400,
      alt: {
        en: "The Little Joy Box Christmas hampers landing page",
        id: "Landing page hampers Natal The Little Joy Box",
      },
      caption: {
        en: "GTM · The Little Joy Box hampers launch, brief → live in one week, Dec 2026",
        id: "GTM · Launch hampers The Little Joy Box, brief → live dalam satu minggu, Des 2026",
      },
    },
    {
      src: bisaBikinBrand,
      width: 595,
      height: 842,
      alt: { en: "Bisa Bikin Brand certificate", id: "Sertifikat Bisa Bikin Brand" },
      caption: {
        en: "Bisa Bikin Brand — Subiakto, Rumah UKM, Jan 2026",
        id: "Bisa Bikin Brand — Subiakto, Rumah UKM, Jan 2026",
      },
    },
  ] satisfies Proof[],
  cvTitle: { en: "Three CVs, one for each role", id: "Tiga CV, satu untuk tiap peran" },
  cvSub: {
    en: "Choose the one that matches the job you are hiring for.",
    id: "Pilih yang sesuai dengan posisi yang Anda rekrut.",
  },
  cvs: [
    {
      tab: "C1 · Full-Stack Marketer",
      doc: DOCS.C1,
      fit: {
        en: "For teams that need one person across brand, paid media, tracking and content.",
        id: "Untuk tim yang butuh satu orang yang memegang brand, paid media, tracking, dan konten.",
      },
    },
    {
      tab: "C2 · Ads Specialist",
      doc: DOCS.C2,
      fit: {
        en: "For roles focused on Meta and Google Ads, CRO and measurement.",
        id: "Untuk posisi yang fokus di Meta dan Google Ads, CRO, dan measurement.",
      },
    },
    {
      tab: "C3 · Brand / GTM",
      doc: DOCS.C3,
      fit: {
        en: "For brand, launch and multi-brand roles that lead a team.",
        id: "Untuk posisi brand, launch, dan multi-brand yang memimpin tim.",
      },
    },
  ] satisfies { tab: string; doc: DocFile; fit: L }[],
  cvNote: {
    en: "ATS-friendly, 2 pages. No rates in any CV.",
    id: "Ramah ATS, 2 halaman. Tidak ada tarif di CV mana pun.",
  },
  certsTitle: { en: "Certificates", id: "Sertifikat" },
  certs: [
    {
      n: "Bisa Bikin Brand",
      d: { en: "Subiakto, Rumah UKM · Jan 2026", id: "Subiakto, Rumah UKM · Jan 2026" },
      img: bisaBikinBrand,
    },
    {
      n: "Full Stack Digital Marketing",
      d: { en: "Belajarlagi, Cohort 23 · May 2026", id: "Belajarlagi, Cohort 23 · Mei 2026" },
      img: fsdmBelajarlagi,
    },
    {
      n: "Full Stack Digital Marketing",
      d: { en: "SBDM, batch 116 · Apr 2026", id: "SBDM, batch 116 · Apr 2026" },
      img: sbdmFullstack,
    },
    {
      n: "Social Media Marketing: Data-Driven Strategy, Content, & Performance Metrics",
      d: { en: "Mekari University · May 2026", id: "Mekari University · Mei 2026" },
      img: mekariSocialMedia,
    },
    {
      n: "Basic Concept of Marketing Management",
      d: { en: "Mekari University · May 2026", id: "Mekari University · Mei 2026" },
      img: mekariBasicMarketing,
    },
  ],
  downloads: [DOCS.P3],
  footer: { en: "Open to full-time remote roles.", id: "Terbuka untuk posisi full-time remote." },
};
