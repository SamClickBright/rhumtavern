import { getClientConfig } from "@/clients";
import { Funnel } from "@/components/funnel/Funnel";
import { StickyCta } from "@/components/StickyCta";
import { VenueInfo } from "@/components/VenueInfo";

export default function Home() {
  const config = getClientConfig();
  return (
    <>
      <Funnel config={config} />
      <VenueInfo config={config} />
      <StickyCta config={config} />
    </>
  );
}
