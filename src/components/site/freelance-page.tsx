import { useT, type L } from "@/lib/i18n";
import { CONTACT, type DocFile } from "@/data/site";
import type { CaseCardData, HeroCase, Proof, Rate, Service } from "@/data/pages/types";
import {
  CaseGrid,
  Container,
  DownloadsSection,
  H2,
  HeroCaseCard,
  HeroTitle,
  PageHeader,
  ProofFigure,
  RatesSection,
  ServicesSection,
  SiteFooter,
  SkipLink,
  btnClass,
} from "./ui";

export interface FreelancePageData {
  cta: L;
  download: L;
  eyebrow: string;
  h1: { a: L; b: L };
  lede: L;
  heroCase: HeroCase;
  servicesTitle: L;
  services: Service[];
  scope?: { label: L; body: L };
  casesTitle: L;
  cases: CaseCardData[];
  proofs: Proof[];
  ratesTitle: L;
  ratesBody: L;
  rates: Rate[];
  ratesNote: L;
  downloads: DocFile[];
  footer: L;
}

// /tracking and /ads: hero + lead case → services → cases + proof → rates → downloads.
export function FreelancePage({ data }: { data: FreelancePageData }) {
  const t = useT();
  return (
    <>
      <SkipLink />
      <PageHeader cta={{ label: data.cta, href: CONTACT.whatsappUrl }} />
      <main id="main" className="bg-white text-ink">
        <section>
          <Container className="flex flex-wrap items-center gap-12 pb-16 pt-12 md:pb-[72px] md:pt-16">
            <div className="min-w-0 flex-[999_1_560px]">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-cobalt">
                {data.eyebrow}
              </p>
              <HeroTitle a={data.h1.a} b={data.h1.b} />
              <p className="mt-[22px] max-w-[580px] text-lg leading-[1.55] text-text-2">
                {t(data.lede)}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#rates" className={btnClass("cobalt")}>
                  {t(data.cta)}
                </a>
                <a href="#downloads" className={btnClass("outline")}>
                  {t(data.download)}
                </a>
              </div>
            </div>
            <HeroCaseCard data={data.heroCase} />
          </Container>
        </section>

        <ServicesSection title={data.servicesTitle} services={data.services}>
          {data.scope && (
            <p className="mt-2 rounded-[10px] bg-scope-bg px-[18px] py-3.5 text-sm leading-normal text-scope-text">
              <b className="text-tag-qa">{t(data.scope.label)}</b> {t(data.scope.body)}
            </p>
          )}
        </ServicesSection>

        <section aria-labelledby="cases-title">
          <Container className="pt-20">
            <H2>
              <span id="cases-title">{t(data.casesTitle)}</span>
            </H2>
            <CaseGrid cases={data.cases} />
            <div className="mt-7 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))]">
              {data.proofs.map((p) => (
                <ProofFigure key={p.src} proof={p} />
              ))}
            </div>
          </Container>
        </section>

        <RatesSection
          title={data.ratesTitle}
          body={data.ratesBody}
          rates={data.rates}
          note={data.ratesNote}
        />
        <DownloadsSection docs={data.downloads} />
      </main>
      <SiteFooter title={data.footer} tone="cobalt" />
    </>
  );
}
