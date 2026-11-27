import Script from "next/script";
import type { ClientConfig } from "@/config/types";

/**
 * GTM + Meta Pixel loaders. IDs come from the client config and are validated
 * (digits / GTM-XXXX) at build time; values are JSON-encoded into the snippets.
 */
export function TrackingScripts({ tracking }: { tracking: ClientConfig["tracking"] }) {
  const { gtmId, metaPixelId, consentDefault } = tracking;
  const gtmOrigin = (tracking.gtmOrigin || "https://www.googletagmanager.com").replace(/\/$/, "");

  const consent = consentDefault
    ? `function gtag(){dataLayer.push(arguments);}
gtag('consent','default',${JSON.stringify({
        ad_storage: consentDefault,
        ad_user_data: consentDefault,
        ad_personalization: consentDefault,
        analytics_storage: consentDefault,
        wait_for_update: 500,
      })});`
    : "";

  return (
    <>
      {gtmId ? (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];${consent}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=${JSON.stringify(gtmOrigin)}+'/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
        </Script>
      ) : null}

      {metaPixelId ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
${consentDefault === "denied" ? "fbq('consent','revoke');" : ""}
fbq('init',${JSON.stringify(metaPixelId)});
fbq('track','PageView');`}
        </Script>
      ) : null}
    </>
  );
}

export function GtmNoScript({ tracking }: { tracking: ClientConfig["tracking"] }) {
  if (!tracking.gtmId) return null;
  const gtmOrigin = (tracking.gtmOrigin || "https://www.googletagmanager.com").replace(/\/$/, "");
  return (
    <noscript>
      <iframe
        src={`${gtmOrigin}/ns.html?id=${encodeURIComponent(tracking.gtmId)}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
