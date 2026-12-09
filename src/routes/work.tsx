import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ScrollProgress, useReveal } from "@/components/portfolio/primitives";
import { HomeHeader, SiteFooter, SkipLink } from "@/components/site/ui";

// Archive of the older, long-form case studies (/work and /work/:slug). Kept so
// old links keep working; the freelance and full-time pages link into it from
// their case cards. Case copy is in Bahasa Indonesia and is not toggled.
export const Route = createFileRoute("/work")({
  component: WorkLayout,
});

function WorkLayout() {
  useReveal();
  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <HomeHeader />
      <main id="main" className="bg-background text-foreground">
        <Outlet />
      </main>
      <SiteFooter
        tone="ink"
        title={{
          en: "Let’s talk about what you need measured.",
          id: "Mari bicara soal apa yang perlu Anda ukur.",
        }}
      />
    </>
  );
}
