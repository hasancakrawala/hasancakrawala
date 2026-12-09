import { createFileRoute } from "@tanstack/react-router";
import { FreelancePage } from "@/components/site/freelance-page";
import { ADS } from "@/data/pages/ads";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/ads")({
  head: () => pageHead(ADS.meta),
  component: () => <FreelancePage data={ADS} />,
});
