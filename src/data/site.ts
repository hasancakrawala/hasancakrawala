import type { L } from "@/lib/i18n";

export const CONTACT = {
  name: "Muhammad Hasan Fikri",
  shortName: "Hasan Fikri",
  whatsappDisplay: "+62 895 330 305 975",
  whatsappUrl: "https://wa.me/62895330305975",
  email: "hasan.cakrawala@gmail.com",
  linkedinDisplay: "linkedin.com/in/muhammad-hasan-fikri",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-hasan-fikri",
  location: "Tangerang Selatan, Indonesia · WIB (UTC+7)",
};

/** A file served from public/docs/. `href` is resolved against the site base path at render time. */
export interface DocFile {
  code: string;
  title: L;
  /** Format, page count and what is inside, e.g. "PDF · 12 pages · 4 cases + proof". */
  meta: L;
  pdf: string;
  /** Optional Word version (CVs only). Leave out until the file exists in public/docs/. */
  docx?: string;
}

// Freelance documents (P1, P2, R1, R2) may mention rates. Full-time documents
// (P3, C1–C3) must not: they are only linked from /leader.
export const DOCS: Record<"P1" | "R1" | "P2" | "R2" | "P3" | "C1" | "C2" | "C3", DocFile> = {
  P1: {
    code: "P1",
    title: { en: "Portfolio · Tracking & Measurement", id: "Portofolio · Tracking & Measurement" },
    meta: { en: "PDF · 12 pages · 4 cases + proof", id: "PDF · 12 halaman · 4 kasus + bukti" },
    pdf: "docs/hasan-portfolio-tracking-measurement.pdf",
  },
  R1: {
    code: "R1",
    title: { en: "Resume · Freelance Tracking", id: "Resume · Freelance Tracking" },
    meta: { en: "PDF · 1 page", id: "PDF · 1 halaman" },
    pdf: "docs/hasan-resume-freelance-tracking.pdf",
  },
  P2: {
    code: "P2",
    title: { en: "Portfolio · Performance Ads", id: "Portofolio · Performance Ads" },
    meta: {
      en: "PDF · 10 pages · A1, A2 + CRO proof",
      id: "PDF · 10 halaman · A1, A2 + bukti CRO",
    },
    pdf: "docs/hasan-portfolio-performance-ads.pdf",
  },
  R2: {
    code: "R2",
    title: { en: "Resume · Freelance Paid Ads", id: "Resume · Freelance Paid Ads" },
    meta: { en: "PDF · 1 page", id: "PDF · 1 halaman" },
    pdf: "docs/hasan-resume-freelance-paid-ads.pdf",
  },
  P3: {
    code: "P3",
    title: {
      en: "Portfolio · Brand, GTM & Full-Stack Leader",
      id: "Portofolio · Brand, GTM & Full-Stack Leader",
    },
    meta: {
      en: "PDF · 10 pages · brand, GTM, team and proof",
      id: "PDF · 10 halaman · brand, GTM, tim, dan bukti",
    },
    pdf: "docs/hasan-portfolio-brand-gtm-leader.pdf",
  },
  C1: {
    code: "C1",
    title: { en: "Full-Stack Digital Marketer", id: "Full-Stack Digital Marketer" },
    meta: { en: "ATS-friendly · 2 pages", id: "Ramah ATS · 2 halaman" },
    pdf: "docs/hasan-cv-fullstack.pdf",
  },
  C2: {
    code: "C2",
    title: { en: "Performance Ads Specialist", id: "Performance Ads Specialist" },
    meta: { en: "ATS-friendly · 2 pages", id: "Ramah ATS · 2 halaman" },
    pdf: "docs/hasan-cv-ads-specialist.pdf",
  },
  C3: {
    code: "C3",
    title: { en: "Brand & Go-to-Market Manager", id: "Brand & Go-to-Market Manager" },
    meta: { en: "ATS-friendly · 2 pages", id: "Ramah ATS · 2 halaman" },
    pdf: "docs/hasan-cv-brand-gtm.pdf",
  },
};

/** Resolves a public/ path against the base path (GitHub Pages serves under /hasancakrawala/). */
export function publicUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path}`;
}
