import { getClientConfig } from "@/clients";
import { Funnel } from "@/components/funnel/Funnel";

export default function Home() {
  return <Funnel config={getClientConfig()} />;
}
