import { createFileRoute } from "@tanstack/react-router";
import { Redirect, redirectHead, type RedirectTarget } from "@/components/site/redirect";

const TARGET: RedirectTarget = { to: "/tracking" };

export const Route = createFileRoute("/tracking-analytics")({
  head: () => redirectHead(TARGET),
  component: () => <Redirect {...TARGET} />,
});
