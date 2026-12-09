import eventsManagerClickId from "@/assets/proof/events-manager-click-id.jpg";
import dedupKeys from "@/assets/proof/dedup-keys.jpg";
import { DOCS } from "@/data/site";
import type { CaseCardData, HeroCase, Proof, Rate, Service } from "./types";

export const TRACKING = {
  meta: {
    title: "Tracking & Measurement (freelance) — Muhammad Hasan Fikri",
    description:
      "Freelance GTM, GA4 and Meta Pixel + Conversions API audits and builds. Tracking audit + fix from $400.",
  },
  cta: { en: "Book a tracking audit", id: "Pesan audit tracking" },
  download: { en: "Download portfolio", id: "Unduh portofolio" },
  eyebrow: "Freelance · Tracking & Measurement",
  h1: {
    a: {
      en: "Your ads may be learning from sales that",
      id: "Iklan Anda mungkin belajar dari penjualan yang",
    },
    b: { en: "never happened.", id: "tidak pernah terjadi." },
  },
  lede: {
    en: "I audit and rebuild GTM, GA4 and Meta Pixel + Conversions API so the algorithm, the report and your team read the same first-party data.",
    id: "Saya mengaudit dan membangun ulang GTM, GA4, dan Meta Pixel + Conversions API supaya algoritma, laporan, dan tim Anda membaca data first-party yang sama.",
  },
  heroCase: {
    label: "Case 01 · Rawdee Glamping",
    stats: [
      {
        k: "5 → 0",
        l: { en: "ad sets on fake Purchase events", id: "ad set dengan event Purchase palsu" },
      },
      {
        k: "2.1×",
        l: { en: "click ID coverage, 45.5% → 94.6%", id: "cakupan click ID, 45,5% → 94,6%" },
      },
      { k: "+12.5%", l: { en: "Lead events added by CAPI", id: "event Lead tambahan dari CAPI" } },
      {
        k: "100%",
        l: { en: "browser + server deduplicated", id: "browser + server terdeduplikasi" },
      },
    ],
    note: {
      en: "Meta Events Manager, early Oct 2026. Measurement quality, not sales. EMQ 6.1/10 at the time, target 8+.",
      id: "Meta Events Manager, awal Okt 2026. Kualitas pengukuran, bukan penjualan. EMQ saat itu 6,1/10, target 8+.",
    },
  } satisfies HeroCase,
  servicesTitle: {
    en: "Six services, in the order the market needs them",
    id: "Enam layanan, diurutkan sesuai kebutuhan pasar",
  },
  services: [
    {
      title: {
        en: "First-party data & server-side signals",
        id: "Data first-party & sinyal server-side",
      },
      body: {
        en: "A visitor ID on your own domain, passed to GA4, Meta (external_id) and every WhatsApp message.",
        id: "ID pengunjung di domain Anda sendiri, diteruskan ke GA4, Meta (external_id), dan setiap pesan WhatsApp.",
      },
    },
    {
      title: {
        en: "Meta Conversions API + deduplication",
        id: "Meta Conversions API + deduplikasi",
      },
      body: {
        en: "Every browser event gets a server copy with the same event ID, verified in Test Events.",
        id: "Setiap event browser punya salinan server dengan event ID yang sama, diverifikasi di Test Events.",
      },
    },
    {
      title: { en: "Offline conversion upload", id: "Upload konversi offline" },
      body: {
        en: "A ref code on each lead matches bookings closed in WhatsApp back to the ad.",
        id: "Kode ref di setiap lead mencocokkan booking yang closing di WhatsApp kembali ke iklannya.",
      },
    },
    {
      title: { en: "Tracking audit", id: "Audit tracking" },
      body: {
        en: "Fake conversions, duplicate triggers, foreign domains, unknown server sources, ranked by severity.",
        id: "Konversi palsu, trigger ganda, domain asing, sumber server tak dikenal, diurutkan berdasarkan tingkat keparahan.",
      },
    },
    {
      title: { en: "GTM & GA4 build", id: "Build GTM & GA4" },
      body: {
        en: "Native templates, variables, hostname locks, key events and custom dimensions.",
        id: "Template native, variabel, kunci hostname, key event, dan custom dimension.",
      },
    },
    {
      title: { en: "Looker Studio reporting", id: "Laporan Looker Studio" },
      body: {
        en: "One business question per page, with an optional weekly email.",
        id: "Satu pertanyaan bisnis per halaman, dengan opsi email mingguan.",
      },
    },
  ] satisfies Service[],
  scope: {
    label: { en: "Honest scope.", id: "Cakupan apa adanya." },
    body: {
      en: "CAPI runs through Meta's integration from a client-side GTM container. Server-side GTM is not offered yet.",
      id: "CAPI berjalan lewat integrasi Meta dari container GTM client-side. Server-side GTM belum ditawarkan.",
    },
  },
  casesTitle: { en: "Case studies", id: "Studi kasus" },
  cases: [
    {
      tag: "client",
      k: "5 → 0",
      l: { en: "fake-Purchase ad sets", id: "ad set Purchase palsu" },
      name: "Rawdee Glamping · full rebuild",
      meta: {
        en: "Early Oct 2026 · Meta Events Manager",
        id: "Awal Okt 2026 · Meta Events Manager",
      },
      slug: "tracking-analytics",
    },
    {
      tag: "qa-results",
      k: "7/7",
      l: { en: "booking CTAs tracked", id: "CTA booking ter-track" },
      name: "Work From Kebun · campaign page",
      meta: { en: "Nov 2026 · pre-launch QA", id: "Nov 2026 · QA pra-launch" },
      slug: "work-from-kebun",
    },
    {
      tag: "own",
      k: { en: "15 tags", id: "15 tag" },
      l: { en: "dedup verified 16 Nov", id: "dedup terverifikasi 16 Nov" },
      name: "Tanah Ciapus · WhatsApp-only page",
      meta: { en: "10–16 Nov 2026", id: "10–16 Nov 2026" },
    },
    {
      tag: "qa-traffic",
      k: { en: "1 week", id: "1 minggu" },
      l: { en: "brief → live, two lanes", id: "brief → live, dua jalur" },
      name: "The Little Joy Box · launch",
      meta: { en: "26 Nov – 3 Dec 2026", id: "26 Nov – 3 Des 2026" },
    },
  ] satisfies CaseCardData[],
  proofs: [
    {
      src: eventsManagerClickId,
      width: 1600,
      height: 1379,
      alt: {
        en: "Meta Events Manager: click ID (fbc) sent on 94.59% of events",
        id: "Meta Events Manager: click ID (fbc) terkirim di 94,59% event",
      },
      caption: {
        en: "Proof · Meta Events Manager, Rawdee Glamping, 8 Oct 2026",
        id: "Bukti · Meta Events Manager, Rawdee Glamping, 8 Okt 2026",
      },
    },
    {
      src: dedupKeys,
      width: 1600,
      height: 917,
      alt: {
        en: "Meta Events Manager deduplication keys: 22 browser and 22 server events, 100% coverage",
        id: "Kunci deduplikasi Meta Events Manager: 22 event browser dan 22 server, cakupan 100%",
      },
      caption: {
        en: "Proof · Meta Events Manager deduplication keys, Rawdee Glamping, 8 Oct 2026",
        id: "Bukti · kunci deduplikasi Meta Events Manager, Rawdee Glamping, 8 Okt 2026",
      },
    },
  ] satisfies Proof[],
  ratesTitle: { en: "Start with an audit.", id: "Mulai dari audit." },
  ratesBody: {
    en: "The cheapest way to learn whether your ad spend is learning from the right signal. You get a severity-ranked report, a measurement plan and a QA log.",
    id: "Cara termurah untuk tahu apakah budget iklan Anda belajar dari sinyal yang benar. Anda dapat laporan temuan berperingkat, measurement plan, dan log QA.",
  },
  rates: [
    {
      service: {
        en: "Tracking audit + fix, 1 site (GTM, GA4, Pixel, CAPI, QA)",
        id: "Audit + perbaikan tracking, 1 situs (GTM, GA4, Pixel, CAPI, QA)",
      },
      rate: { en: "$400", id: "$400" },
    },
    {
      service: {
        en: "Full GTM build, quoted after the audit",
        id: "Build GTM lengkap, harga setelah audit",
      },
      rate: { en: "from $900", id: "mulai $900" },
    },
    {
      service: {
        en: "CRO sprint, 1 landing page, 7 days",
        id: "Sprint CRO, 1 landing page, 7 hari",
      },
      rate: { en: "$600", id: "$600" },
    },
    {
      service: { en: "Hourly tracking work", id: "Pekerjaan tracking per jam" },
      rate: { en: "$25 / hour", id: "$25 / jam" },
    },
  ] satisfies Rate[],
  ratesNote: {
    en: "Introductory rates, reviewed after three months.",
    id: "Tarif perkenalan, ditinjau setelah tiga bulan.",
  },
  downloads: [DOCS.P1, DOCS.R1],
  footer: { en: "Tracking that tells the truth.", id: "Tracking yang jujur." },
};
