import { createFileRoute } from "@tanstack/react-router";
import { FreelancePage } from "@/components/site/freelance-page";
import { TRACKING } from "@/data/pages/tracking";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/tracking")({
  head: () => pageHead(TRACKING.meta),
  component: () => <FreelancePage data={TRACKING} />,
});
