import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useLang, useT, type L, type Text } from "@/lib/i18n";
import { CONTACT, publicUrl, type DocFile } from "@/data/site";
import type {
  CaseCardData,
  CaseTag,
  HeroCase,
  Proof,
  Rate,
  Service,
  Stat,
} from "@/data/pages/types";

/* ---------- Layout ---------- */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-[1240px] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.16em] ${onDark ? "text-lime" : "text-cobalt"}`}
    >
      {children}
    </p>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] md:text-4xl ${className}`}
    >
      {children}
    </h2>
  );
}

export function SkipLink() {
  const t = useT();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
    >
      {t({ en: "Skip to content", id: "Langsung ke konten" })}
    </a>
  );
}

/* ---------- Buttons ---------- */

type BtnVariant = "cobalt" | "ink" | "outline" | "outline-light" | "lime" | "ghost-light";

const BTN: Record<BtnVariant, string> = {
  cobalt: "bg-cobalt text-white hover:bg-cobalt-dark",
  ink: "bg-ink text-white hover:bg-ink-2",
  outline: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border-[1.5px] border-white text-white hover:bg-white hover:text-ink",
  lime: "bg-lime text-ink font-bold hover:brightness-95",
  "ghost-light": "text-on-cobalt hover:text-white underline-offset-4 hover:underline",
};

export function btnClass(variant: BtnVariant, size: "md" | "lg" = "md") {
  const pad = size === "lg" ? "px-6 py-4" : "px-[22px] py-[15px]";
  return `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[10px] text-[15px] font-semibold transition-colors ${pad} ${BTN[variant]}`;
}

/* ---------- Header ---------- */

function LangToggle() {
  const { lang, setLang } = useLang();
  const opt = (value: "en" | "id", label: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      lang={value}
      className={`min-h-9 px-3.5 text-xs font-semibold transition-colors ${
        lang === value ? "bg-ink text-white" : "bg-white text-ink hover:bg-gray-bg"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Language / Bahasa"
      className="flex overflow-hidden rounded-full border border-[#C9CDD6]"
    >
      {opt("en", "EN")}
      {opt("id", "ID")}
    </div>
  );
}

function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 font-display text-lg font-bold text-ink"
      aria-label={`${CONTACT.shortName} — home`}
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-cobalt" />
      {CONTACT.shortName}
    </Link>
  );
}

const navLink = "inline-flex min-h-10 items-center text-sm font-medium text-ink hover:text-cobalt";
const navLabel = "text-[11px] uppercase tracking-[0.14em] text-dim";

/** Homepage header: the two lanes as navigation. */
export function HomeHeader() {
  const t = useT();
  return (
    <header className="sticky top-0 z-50 border-b border-line-2 bg-white/95 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <Brand />
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className={navLabel}>Freelance</span>
          <Link to="/tracking" className={navLink}>
            Tracking
          </Link>
          <Link to="/ads" className={navLink}>
            Meta Ads
          </Link>
          <span aria-hidden="true" className="hidden h-[18px] w-px bg-line sm:block" />
          <span className={navLabel}>Full-time</span>
          <Link to="/leader" className={navLink}>
            {t({ en: "Brand & GTM Leader", id: "Brand & GTM Leader" })}
          </Link>
          <LangToggle />
        </nav>
      </Container>
    </header>
  );
}

/** Inner-page header: back to home, language, and the page's own call to action. */
export function PageHeader({ cta }: { cta: { label: L; href: string } }) {
  const t = useT();
  const external = cta.href.startsWith("http");
  return (
    <header className="sticky top-0 z-50 border-b border-line-2 bg-white/95 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <Brand />
        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            to="/"
            className="inline-flex min-h-10 items-center text-sm font-medium text-text-2 hover:text-cobalt"
          >
            <span aria-hidden="true">←&nbsp;</span>
            {t({ en: "Home", id: "Beranda" })}
          </Link>
          <LangToggle />
          <a
            href={cta.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex min-h-10 items-center rounded-lg bg-cobalt px-4 text-sm font-semibold text-white hover:bg-cobalt-dark"
          >
            {t(cta.label)}
          </a>
        </div>
      </Container>
    </header>
  );
}

/* ---------- Hero pieces ---------- */

export function HeroTitle({
  a,
  b,
  accent = "text-cobalt",
  size = "md:text-[58px]",
}: {
  a: L;
  b: L;
  accent?: string;
  /** Desktop size: 58px on inner pages, 64px on the homepage. */
  size?: string;
}) {
  const t = useT();
  return (
    <h1 className={`font-display text-[40px] font-bold leading-[1.03] tracking-[-0.03em] ${size}`}>
      {t(a)} <span className={accent}>{t(b)}</span>
    </h1>
  );
}

/** Dark card beside a freelance hero: the lead case in four numbers, with its source. */
export function HeroCaseCard({ data }: { data: HeroCase }) {
  const t = useT();
  return (
    <aside className="flex-[1_1_380px] rounded-2xl bg-ink p-7 text-white md:px-[30px]">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-lime">{data.label}</p>
      <dl className="mt-[18px] grid grid-cols-2 gap-[22px]">
        {data.stats.map((s) => (
          <div key={s.k} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-[13px] text-on-dark">{t(s.l)}</dt>
            <dd className="font-display text-[30px] font-bold md:text-[32px]">{s.k}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 border-t border-[#2A2F38] pt-3 text-xs leading-normal text-on-dark-dim">
        {t(data.note)}
      </p>
    </aside>
  );
}

/* ---------- Stats ---------- */

export function StatGrid({
  stats,
  mutedClass = "text-on-cobalt",
}: {
  stats: Stat[];
  mutedClass?: string;
}) {
  const t = useT();
  return (
    <dl className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
      {stats.map((s) => (
        <div key={s.k} className="flex flex-col-reverse justify-end">
          <dt>
            <span className={`mt-1.5 block text-sm ${mutedClass}`}>{t(s.l)}</span>
            {s.m && <span className="mt-1.5 block text-xs text-on-cobalt-dim">{t(s.m)}</span>}
          </dt>
          <dd className="font-display text-[30px] font-bold tracking-[-0.02em] md:text-[40px]">
            {s.k}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Services ---------- */

export function ServicesSection({
  title,
  services,
  children,
}: {
  title: L;
  services: Service[];
  children?: ReactNode;
}) {
  const t = useT();
  return (
    <section className="border-y border-line-2 bg-gray-bg">
      <Container className="py-16 md:py-[72px]">
        <H2>{t(title)}</H2>
        <ol className="mt-7 grid gap-x-8 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {services.map((s, i) => (
            <li key={i} className="border-t-2 border-ink pb-6 pt-4">
              <p className="text-xs font-bold tracking-[0.1em] text-cobalt">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 font-sans text-lg font-semibold tracking-normal">
                {t(s.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-2">{t(s.body)}</p>
            </li>
          ))}
        </ol>
        {children}
      </Container>
    </section>
  );
}

/* ---------- Case cards ---------- */

const TAGS: Record<CaseTag, { label: string; className: string }> = {
  client: { label: "Client", className: "bg-tag-client-bg text-tag-client" },
  "qa-results": { label: "QA results", className: "bg-tag-qa-bg text-tag-qa" },
  "qa-traffic": { label: "QA traffic", className: "bg-tag-qa-bg text-tag-qa" },
  own: { label: "Own project", className: "bg-tag-own-bg text-tag-own" },
};

export function StatusTag({ tag }: { tag: CaseTag }) {
  const { label, className } = TAGS[tag];
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${className}`}
    >
      {label}
    </span>
  );
}

function CaseCard({ c }: { c: CaseCardData }) {
  const t = useT();
  const body = (
    <>
      <StatusTag tag={c.tag} />
      <p className="mt-3.5 font-display text-[28px] font-bold tracking-[-0.02em]">{t(c.k)}</p>
      <p className="mt-1 text-sm text-text-2">{t(c.l)}</p>
      <h3 className="mt-3.5 font-sans text-[15px] font-semibold tracking-normal">{t(c.name)}</h3>
      <p className="mt-1 text-xs text-dim">{t(c.meta)}</p>
      {c.slug && (
        <p className="mt-4 text-sm font-semibold text-cobalt-dark">
          {t({ en: "Read the case", id: "Baca studi kasus" })} <span aria-hidden="true">→</span>
        </p>
      )}
    </>
  );
  const box = "block h-full rounded-[14px] border border-line p-[22px] text-ink";
  return c.slug ? (
    <Link
      to="/work/$slug"
      params={{ slug: c.slug }}
      className={`${box} transition-colors hover:border-cobalt`}
    >
      {body}
    </Link>
  ) : (
    <div className={box}>{body}</div>
  );
}

export function CaseGrid({ cases }: { cases: CaseCardData[] }) {
  return (
    <ul className="mt-7 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))]">
      {cases.map((c, i) => (
        <li key={i}>
          <CaseCard c={c} />
        </li>
      ))}
    </ul>
  );
}

/* ---------- Proof screenshots ---------- */

export function ProofFigure({ proof, framed = false }: { proof: Proof; framed?: boolean }) {
  const t = useT();
  return (
    <figure className="m-0">
      <div
        className={
          framed
            ? "flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-line bg-gray-bg"
            : ""
        }
      >
        <img
          src={proof.src}
          alt={t(proof.alt)}
          width={proof.width}
          height={proof.height}
          loading="lazy"
          decoding="async"
          className={
            framed
              ? "h-full w-full object-contain object-top"
              : "block h-auto w-full rounded-xl border border-line"
          }
        />
      </div>
      <figcaption className="mt-2 text-xs text-dim">{t(proof.caption)}</figcaption>
    </figure>
  );
}

/* ---------- Rates ---------- */

export function RatesSection({
  title,
  body,
  rates,
  note,
}: {
  title: L;
  body: L;
  rates: Rate[];
  note: L;
}) {
  const t = useT();
  return (
    <section id="rates" aria-labelledby="rates-title">
      <Container className="flex flex-wrap gap-10 pt-20">
        <div className="flex-[1_1_320px]">
          <H2>
            <span id="rates-title">{t(title)}</span>
          </H2>
          <p className="mt-3.5 text-base leading-relaxed text-text-2">{t(body)}</p>
        </div>
        <div className="min-w-0 flex-[999_1_480px] overflow-x-auto">
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr>
                {[t({ en: "Service", id: "Layanan" }), t({ en: "Rate", id: "Tarif" })].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="border-b-2 border-ink px-2 py-2.5 text-left text-xs uppercase tracking-[0.1em] text-dim"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rates.map((r, i) => (
                <tr key={i}>
                  <td className="border-b border-line-2 px-2 py-3.5">{t(r.service)}</td>
                  <td className="whitespace-nowrap border-b border-line-2 px-2 py-3.5 font-bold text-cobalt-dark">
                    {t(r.rate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2.5 text-[13px] text-dim">{t(note)}</p>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Downloads ---------- */

export function DownloadCard({ doc }: { doc: DocFile }) {
  const t = useT();
  return (
    <a
      href={publicUrl(doc.pdf)}
      target="_blank"
      rel="noopener"
      className="flex items-center justify-between gap-4 rounded-[14px] border-[1.5px] border-cobalt px-6 py-[22px] text-ink transition-colors hover:bg-cobalt-soft"
    >
      <span>
        <span className="block text-base font-bold">{t(doc.title)}</span>
        <span className="text-[13px] text-dim">{t(doc.meta)}</span>
      </span>
      <span className="shrink-0 font-bold text-cobalt">
        <span aria-hidden="true">↓ </span>PDF
      </span>
    </a>
  );
}

export function DownloadsSection({ docs }: { docs: DocFile[] }) {
  const t = useT();
  return (
    <section id="downloads" aria-label={t({ en: "Downloads", id: "Unduhan" })}>
      <Container className="pt-[72px]">
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {docs.map((d) => (
            <DownloadCard key={d.code} doc={d} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Footer ---------- */

export function SiteFooter({
  title,
  tone,
  showHome = true,
}: {
  title: Text;
  tone: "cobalt" | "ink";
  showHome?: boolean;
}) {
  const t = useT();
  const bg = tone === "cobalt" ? "bg-cobalt" : "bg-ink";
  const muted = tone === "cobalt" ? "text-on-cobalt" : "text-on-dark";
  return (
    <footer className={`mt-[88px] text-white ${bg}`}>
      <Container className="py-14">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="flex-[1_1_420px] font-display text-[28px] font-bold leading-[1.15] md:text-[34px]">
            {t(title)}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btnClass("lime")}
            >
              WhatsApp
            </a>
            <a href={`mailto:${CONTACT.email}`} className={btnClass("outline-light")}>
              Email
            </a>
            {showHome && (
              <Link to="/" className={btnClass("ghost-light")}>
                <span aria-hidden="true">←</span> {t({ en: "Home", id: "Beranda" })}
              </Link>
            )}
          </div>
        </div>
        <address
          className={`mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-sm not-italic ${muted}`}
        >
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            WhatsApp {CONTACT.whatsappDisplay}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
            {CONTACT.email}
          </a>
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <span>{CONTACT.location}</span>
        </address>
      </Container>
    </footer>
  );
}
