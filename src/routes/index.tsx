import { createFileRoute, Link } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { HOME } from "@/data/pages/home";
import { PORTRAIT } from "@/data/site-images";
import eventsManagerClickId from "@/assets/proof/events-manager-click-id.jpg";
import adsManagerAfter from "@/assets/proof/ads-manager-after.jpg";
import littleJoyBoxLp from "@/assets/proof/little-joy-box-lp.jpg";
import { TornPaper } from "@/components/site/torn-paper";
import {
  Container,
  Eyebrow,
  H2,
  HeroTitle,
  HomeHeader,
  SiteFooter,
  SkipLink,
  StatGrid,
  btnClass,
} from "@/components/site/ui";

export const Route = createFileRoute("/")({
  component: Home,
});

// The homepage is a door: two lanes (freelance, full-time) in one screen.
// No CV files here; rates only as "from" chips on the freelance cards.
function Home() {
  const t = useT();
  const f = HOME.freelance;
  const ft = HOME.fulltime;
  return (
    <>
      <SkipLink />
      <HomeHeader />
      <main id="main" className="bg-white text-ink">
        {/* Hero */}
        <section>
          <Container className="flex flex-wrap items-end gap-8 pt-10 md:pt-14">
            <div className="min-w-0 flex-[999_1_560px] pb-16 md:pb-[72px]">
              <p className="mb-[18px] text-xs font-bold uppercase tracking-[0.16em] text-cobalt">
                {HOME.eyebrow}
              </p>
              <HeroTitle a={HOME.h1.a} b={HOME.h1.b} size="md:text-[64px] md:leading-[1.02]" />
              <p className="mt-[22px] max-w-[560px] text-lg leading-[1.55] text-text-2">
                {t(HOME.lede)}
              </p>
              <div className="mt-[30px] flex flex-wrap gap-3">
                <a href="#freelance" className={btnClass("cobalt", "lg")}>
                  {t(HOME.door1)} <span aria-hidden="true">→</span>
                </a>
                <a href="#fulltime" className={btnClass("ink", "lg")}>
                  {t(HOME.door2)} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="flex flex-[1_1_380px] justify-center">
              <img
                src={PORTRAIT.src}
                width={PORTRAIT.width}
                height={PORTRAIT.height}
                alt="Muhammad Hasan Fikri"
                fetchPriority="high"
                className="block h-auto w-full max-w-[430px]"
              />
            </div>
          </Container>
        </section>

        {/* Torn paper → cobalt proof band */}
        <section aria-labelledby="proof-title" className="relative -mt-[46px]">
          <TornPaper />
          <div className="-mt-px bg-cobalt text-white">
            <Container className="pb-[46px] pt-[22px]">
              <p
                id="proof-title"
                className="text-xs font-bold uppercase tracking-[0.16em] text-lime"
              >
                {t(HOME.proofLabel)}
              </p>
              <div className="mt-[22px]">
                <StatGrid stats={HOME.proof} />
              </div>
              <p className="mt-[26px] border-t border-white/25 pt-3.5 text-xs leading-normal text-on-cobalt-dim">
                {t(HOME.proofNote)}
              </p>
            </Container>
          </div>
        </section>

        {/* Freelance door */}
        <section id="freelance" aria-labelledby="freelance-title">
          <Container className="pt-20 md:pt-[88px]">
            <Eyebrow>{f.eyebrow}</Eyebrow>
            <H2 className="mt-2.5 md:text-[40px]">
              <span id="freelance-title">{t(f.title)}</span>
            </H2>
            <div className="mt-8 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
              <LaneCard
                to="/tracking"
                img={eventsManagerClickId}
                imgPosition="object-bottom"
                imgAlt={t({
                  en: "Meta Events Manager showing click ID coverage at 94.59%",
                  id: "Meta Events Manager menunjukkan cakupan click ID 94,59%",
                })}
                lane={f.tracking}
              />
              <LaneCard
                to="/ads"
                img={adsManagerAfter}
                imgAlt={t({
                  en: "Meta Ads Manager after restructuring the account",
                  id: "Meta Ads Manager setelah akun direstruktur",
                })}
                lane={f.ads}
              />
            </div>
          </Container>
        </section>

        {/* Full-time door */}
        <section id="fulltime" aria-labelledby="fulltime-title">
          <Container className="pt-20">
            <Eyebrow>{ft.eyebrow}</Eyebrow>
            <H2 className="mt-2.5 md:text-[40px]">
              <span id="fulltime-title">{t(ft.title)}</span>
            </H2>
            <Link
              to="/leader"
              className="group mt-8 flex flex-wrap overflow-hidden rounded-2xl bg-ink text-white outline-offset-4"
            >
              <div className="min-w-0 flex-[999_1_520px] p-7 md:px-[38px] md:py-9">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-lime">
                  {ft.label}
                </p>
                <h3 className="mt-2.5 font-display text-[26px] font-bold leading-[1.2] md:text-[30px]">
                  {t(ft.cardTitle)}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-on-dark">{t(ft.body)}</p>
                <ul className="mt-[22px] flex flex-wrap gap-2 text-[13px] font-semibold">
                  {ft.chips.map((c) => (
                    <li key={c.en} className="rounded-full bg-ink-2 px-3 py-[7px] text-line-2">
                      {t(c)}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm font-semibold text-lime">
                  {t({ en: "See experience and CVs", id: "Lihat pengalaman dan CV" })}{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </p>
              </div>
              <div className="relative min-h-[260px] flex-[1_1_360px] overflow-hidden">
                <img
                  src={littleJoyBoxLp}
                  width={1299}
                  height={1400}
                  loading="lazy"
                  alt={t({
                    en: "The Little Joy Box hampers landing page",
                    id: "Landing page hampers The Little Joy Box",
                  })}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
            </Link>
          </Container>
        </section>
      </main>
      <SiteFooter title={HOME.footer} tone="ink" showHome={false} />
    </>
  );
}

function LaneCard({
  to,
  img,
  imgAlt,
  imgPosition = "object-top",
  lane,
}: {
  to: "/tracking" | "/ads";
  img: string;
  imgAlt: string;
  /** Which part of the screenshot the 190px crop keeps. */
  imgPosition?: string;
  lane: typeof HOME.freelance.tracking;
}) {
  const t = useT();
  return (
    <Link
      to={to}
      className="group block overflow-hidden rounded-2xl border border-line text-ink transition-colors hover:border-cobalt"
    >
      <img
        src={img}
        alt={imgAlt}
        loading="lazy"
        className={`block h-[190px] w-full border-b border-line-2 object-cover ${imgPosition}`}
      />
      <div className="px-[26px] pb-[26px] pt-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">{lane.label}</p>
        <h3 className="mt-2 font-display text-[26px] font-bold leading-[1.2]">{t(lane.title)}</h3>
        <p className="mt-2.5 text-[15px] leading-[1.55] text-text-2">{lane.body}</p>
        <ul className="mt-[18px] flex flex-wrap gap-2 text-[13px] font-semibold">
          {lane.chips.map((c) => (
            <li key={c.en} className="rounded-full bg-cobalt-soft px-3 py-[7px] text-cobalt-dark">
              {t(c)}
            </li>
          ))}
          <li className="rounded-full bg-[#F2F3F5] px-3 py-[7px] text-text-2">{t(lane.price)}</li>
        </ul>
      </div>
    </Link>
  );
}
