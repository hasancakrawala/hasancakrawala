import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";

export type RedirectTarget = { to: "/tracking" | "/ads" | "/leader"; hash?: string };

// Old URLs (before the Dec 2026 redesign). Vercel answers them with a 308 from
// vercel.json; on static hosts (GitHub Pages) this prerendered page does it:
// a meta refresh for no-JS visitors and crawlers, a client navigation otherwise.
export function redirectHead({ to, hash }: RedirectTarget) {
  const url = `${import.meta.env.BASE_URL}${to.slice(1)}${hash ? `#${hash}` : ""}`;
  return {
    meta: [
      { title: "Moved — Muhammad Hasan Fikri" },
      { name: "robots", content: "noindex" },
      { httpEquiv: "refresh", content: `0; url=${url}` },
    ],
  };
}

export function Redirect({ to, hash }: RedirectTarget) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to, hash, replace: true });
  }, [navigate, to, hash]);
  return (
    <p className="p-8 text-sm text-dim">
      Moved to{" "}
      <a
        className="text-cobalt-dark underline"
        href={`${import.meta.env.BASE_URL}${to.slice(1)}${hash ? `#${hash}` : ""}`}
      >
        {to}
      </a>
      .
    </p>
  );
}
