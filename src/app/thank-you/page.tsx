import type { Metadata } from "next";
import { getClientConfig } from "@/clients";
import { ThankYou } from "@/components/ThankYou";

export function generateMetadata(): Metadata {
  const c = getClientConfig();
  return {
    title: `Thank you | ${c.venue.name}`,
    robots: { index: false, follow: false },
  };
}

export default function ThankYouPage() {
  return <ThankYou config={getClientConfig()} />;
}
