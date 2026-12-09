import { createFileRoute } from "@tanstack/react-router";
import { Redirect, redirectHead, type RedirectTarget } from "@/components/site/redirect";

const TARGET: RedirectTarget = { to: "/leader", hash: "certificates" };

export const Route = createFileRoute("/certifications")({
  head: () => redirectHead(TARGET),
  component: () => <Redirect {...TARGET} />,
});
