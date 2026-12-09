import { useRef, useState, type KeyboardEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { LEADER } from "@/data/pages/leader";
import { PORTRAIT } from "@/data/site-images";
import { publicUrl } from "@/data/site";
import { pageHead } from "@/lib/head";
import {
  Container,
  DownloadsSection,
  H2,
  HeroTitle,
  PageHeader,
  ProofFigure,
  SiteFooter,
  SkipLink,
  StatGrid,
  btnClass,
} from "@/components/site/ui";

export const Route = createFileRoute("/leader")({
  head: () => pageHead(LEADER.meta),
  component: Leader,
});

// Full-time lane. Never shows rates, here or in the CVs it links.
function Leader() {
  const t = useT();
  return (
    <>
      <SkipLink />
      <PageHeader cta={{ label: LEADER.cta, href: "#cv" }} />
      <main id="main" className="bg-white text-ink">
        {/* Dark hero */}
        <section className="bg-ink text-white">
          <Container className="flex flex-wrap items-end gap-10 pt-12 md:pt-16">
            <div className="min-w-0 flex-[999_1_560px] pb-12 md:pb-16">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-lime">
                {LEADER.eyebrow}
              </p>
              <HeroTitle a={LEADER.h1.a} b={LEADER.h1.b} accent="text-periwinkle" />
              <p className="mt-[22px] max-w-[580px] text-lg leading-[1.55] text-on-dark">
                {t(LEADER.lede)}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#cv" className={btnClass("lime")}>
                  {t(LEADER.cta)}
                </a>
                <a href="#downloads" className={btnClass("outline-light")}>
                  {t(LEADER.download)}
                </a>
              </div>
            </div>
            <div className="flex flex-[1_1_360px] justify-center">
              <img
                src={PORTRAIT.src}
                width={PORTRAIT.width}
                height={PORTRAIT.height}
                alt="Muhammad Hasan Fikri"
                fetchPriority="high"
                className="block h-auto w-full max-w-[400px]"
              />
            </div>
          </Container>
        </section>

        {/* Cobalt stat band */}
        <section aria-label={t({ en: "Results", id: "Hasil" })} className="bg-cobalt text-white">
          <Container className="py-11">
            <StatGrid stats={LEADER.stats} />
          </Container>
        </section>

        {/* Experience timeline */}
        <section aria-labelledby="exp-title">
          <Container className="pt-20">
            <H2>
              <span id="exp-title">{t(LEADER.experienceTitle)}</span>
            </H2>
            <ol className="mt-6">
              {LEADER.experience.map((r) => (
                <li
                  key={r.when.en}
                  className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line py-5"
                >
                  <p className="flex-[0_0_200px] text-sm font-semibold text-dim">{t(r.when)}</p>
                  <div className="min-w-0 flex-[1_1_520px]">
                    <h3 className="font-sans text-lg font-semibold tracking-normal">
                      {t(r.title)}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-text-2">{t(r.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Visual proof */}
        <section aria-label={t({ en: "Visual proof", id: "Bukti visual" })}>
          <Container className="grid gap-5 pt-[72px] [grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))]">
            {LEADER.proofs.map((p) => (
              <ProofFigure key={p.src} proof={p} framed />
            ))}
          </Container>
        </section>

        <CvPicker />

        {/* Certificates */}
        <section id="certificates" aria-labelledby="certs-title">
          <Container className="pt-[72px]">
            <H2 className="md:text-[28px]">
              <span id="certs-title">{t(LEADER.certsTitle)}</span>
            </H2>
            <ul className="mt-5 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr))]">
              {LEADER.certs.map((c) => (
                <li key={c.img}>
                  <a
                    href={c.img}
                    target="_blank"
                    rel="noopener"
                    className="flex h-full items-start gap-3.5 rounded-xl border border-line px-[18px] py-4 transition-colors hover:border-cobalt"
                  >
                    <img
                      src={c.img}
                      alt=""
                      loading="lazy"
                      className="h-12 w-16 shrink-0 rounded border border-line-2 object-cover"
                    />
                    <span>
                      <span className="block text-[15px] font-semibold leading-[1.35] text-ink">
                        {c.n}
                      </span>
                      <span className="mt-1.5 block text-[13px] text-dim">{t(c.d)}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <DownloadsSection docs={LEADER.downloads} />
      </main>
      <SiteFooter title={LEADER.footer} tone="ink" />
    </>
  );
}

/** Three pill tabs; the panel below swaps to the chosen CV. Arrow keys move between tabs. */
function CvPicker() {
  const t = useT();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cv = LEADER.cvs[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = LEADER.cvs.length;
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % n
        : e.key === "ArrowLeft"
          ? (active - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="cv" aria-labelledby="cv-title">
      <Container className="pt-20">
        <H2>
          <span id="cv-title">{t(LEADER.cvTitle)}</span>
        </H2>
        <p className="mt-2.5 text-base text-text-2">{t(LEADER.cvSub)}</p>
        <div role="tablist" aria-labelledby="cv-title" className="mt-6 flex flex-wrap gap-2.5">
          {LEADER.cvs.map((c, i) => (
            <button
              key={c.doc.code}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`cv-tab-${c.doc.code}`}
              aria-selected={i === active}
              aria-controls="cv-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`min-h-11 rounded-full border-[1.5px] border-ink px-[18px] py-3 text-sm font-semibold transition-colors ${
                i === active ? "bg-ink text-white" : "bg-white text-ink hover:bg-gray-bg"
              }`}
            >
              {c.tab}
            </button>
          ))}
        </div>
        <div
          id="cv-panel"
          role="tabpanel"
          aria-labelledby={`cv-tab-${cv.doc.code}`}
          aria-live="polite"
          className="mt-5 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line-2 bg-gray-bg p-7"
        >
          <div className="min-w-0 flex-[1_1_420px]">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">
              CV {cv.doc.code}
            </p>
            <h3 className="mt-1.5 font-display text-[26px] font-bold">{t(cv.doc.title)}</h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-text-2">{t(cv.fit)}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={publicUrl(cv.doc.pdf)}
              target="_blank"
              rel="noopener"
              className={btnClass("cobalt")}
            >
              <span aria-hidden="true">↓</span> PDF
            </a>
            {cv.doc.docx && (
              <a
                href={publicUrl(cv.doc.docx)}
                download
                className={`${btnClass("outline")} border-cobalt text-cobalt-dark hover:bg-cobalt hover:text-white`}
              >
                <span aria-hidden="true">↓</span> DOCX
              </a>
            )}
          </div>
        </div>
        <p className="mt-2.5 text-[13px] text-dim">{t(LEADER.cvNote)}</p>
      </Container>
    </section>
  );
}
