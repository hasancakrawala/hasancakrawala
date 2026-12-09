import { createFileRoute } from "@tanstack/react-router";
import { Redirect, redirectHead, type RedirectTarget } from "@/components/site/redirect";

const TARGET: RedirectTarget = { to: "/leader" };

export const Route = createFileRoute("/brand-marketing")({
  head: () => redirectHead(TARGET),
  component: () => <Redirect {...TARGET} />,
});
