import { getClientConfig } from "@/clients";
import { EnquiryPage } from "@/components/enquiry/EnquiryPage";
import { QuizLanding } from "@/components/landing/QuizLanding";
import { Funnel } from "@/components/funnel/Funnel";
import { StickyCta } from "@/components/StickyCta";
import { VenueInfo } from "@/components/VenueInfo";

export default function Home() {
  const config = getClientConfig();
  // Single-page enquiry form for call-led clients (see `funnel.mode`).
  if (config.funnel.mode === "form") return <EnquiryPage config={config} />;
  // Questions in a card over a hero photo, with the page's sections below.
  if (config.funnel.mode === "card") return <QuizLanding config={config} />;
  return (
    <>
      <a
        href="#enquire"
        className="sr-only rounded-full bg-action text-[16px] font-bold text-action-contrast focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-5 focus:py-3"
      >
        Skip to the questions
      </a>
      <Funnel config={config} />
      <VenueInfo config={config} />
      <StickyCta config={config} />
    </>
  );
}
