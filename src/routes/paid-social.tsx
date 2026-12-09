import { createFileRoute } from "@tanstack/react-router";
import { Redirect, redirectHead, type RedirectTarget } from "@/components/site/redirect";

const TARGET: RedirectTarget = { to: "/ads" };

export const Route = createFileRoute("/paid-social")({
  head: () => redirectHead(TARGET),
  component: () => <Redirect {...TARGET} />,
});
