import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { CSSProperties } from "react";
import { getClientConfig } from "@/clients";
import { fontClasses } from "@/lib/fonts";
import { keys, PROGRESS_TTL_MS } from "@/lib/storage";
import { GtmNoScript, TrackingScripts } from "@/components/TrackingScripts";
import "./globals.css";

/**
 * Runs before hydration. A visitor with saved answers is put back on their
 * question once the funnel hydrates; until then `data-resuming` hides
 * question 1 so it doesn't flash first (globals.css, `.resume-hide`). The
 * funnel removes the attribute. Harmless on other pages: nothing there hides.
 */
function resumeScript(clientId: string) {
  const key = JSON.stringify(keys.progress(clientId));
  return `try{var p=JSON.parse(sessionStorage.getItem(${key})||"null");if(p&&p.step>0&&Date.now()-p.savedAt<${PROGRESS_TTL_MS})document.documentElement.setAttribute("data-resuming","")}catch(e){}`;
}

function siteUrl() {
  const explicit = process.env.SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (explicit) return new URL(explicit);
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

export function generateMetadata(): Metadata {
  const c = getClientConfig();
  return {
    metadataBase: siteUrl(),
    title: c.seo.title,
    description: c.seo.description,
    robots: c.seo.noindex ? { index: false, follow: false } : undefined,
    icons: c.branding.favicon ? { icon: c.branding.favicon, apple: c.branding.favicon } : undefined,
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: c.venue.name,
      title: c.seo.title,
      description: c.seo.description,
      images: [{ url: c.branding.heroImage.src, alt: c.branding.heroImage.alt }],
    },
    formatDetection: { telephone: false },
  };
}

export function generateViewport(): Viewport {
  const c = getClientConfig();
  return {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: c.theme.colors.background,
  };
}

/** Tracking only runs on production builds, and can be switched off per environment. */
const trackingEnabled = process.env.NODE_ENV === "production" && process.env.DISABLE_TRACKING !== "1";

/**
 * Sends GA4 through the Stape server. The GA4 property's Google tag
 * (G-7B5X3H5VH5, linked to GTM-WBZ9S2J9) ignores server_container_url set in
 * GTM's Google tag, so hits went straight to Google. Setting it globally
 * before GTM loads works. Remove once GA4 hits reach sst.rhumtavern.co.uk without it.
 */
const SST_SERVER_URL = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('set',{server_container_url:'https://sst.rhumtavern.co.uk'})})();`;

/** Google Tag Manager head code, exactly as Stape issued it (GTM-PQFQ74JG). */
const GTM_HEAD = String.raw`!function(){"use strict";function l(e){for(var t=e,r=0,n=document.cookie.split(";");r<n.length;r++){var o=n[r].split("=");if(o[0].trim()===t)return o[1]}}function s(e){return localStorage.getItem(e)}function u(e){return window[e]}function A(e,t){e=document.querySelector(e);return t?null==e?void 0:e.getAttribute(t):null==e?void 0:e.textContent}var e=window,t=document,r="script",n="dataLayer",o="https://sst.rhumtavern.co.uk",a="https://load.sst.rhumtavern.co.uk",i="efbmlsdbj",c="59j0lm=AwZZNDggTzY7JDVEWCclQBxfVl1dSwYIVxAMBgEZAxAPEApdDwJMEwE%3D",g="stapeUserId",v="",E="",d=!1;try{var d=!!g&&(m=navigator.userAgent,!!(m=new RegExp("Version/([0-9._]+)(.Mobile)?.*Safari.").exec(m)))&&16.4<=parseFloat(m[1]),f="stapeUserId"===g,I=d&&!f?function(e,t,r){void 0===t&&(t="");var n={cookie:l,localStorage:s,jsVariable:u,cssSelector:A},t=Array.isArray(t)?t:[t];if(e&&n[e])for(var o=n[e],a=0,i=t;a<i.length;a++){var c=i[a],c=r?o(c,r):o(c);if(c)return c}else console.warn("invalid uid source",e)}(g,v,E):void 0;d=d&&(!!I||f)}catch(e){console.error(e)}var m=e,g=(m[n]=m[n]||[],m[n].push({"gtm.start":(new Date).getTime(),event:"gtm.js"}),t.getElementsByTagName(r)[0]),v=I?"&bi="+encodeURIComponent(I):"",E=t.createElement(r),f=(d&&(i=8<i.length?i.replace(/([a-z]{8}$)/,"kp$1"):"kp"+i),!d&&a?a:o);E.async=!0,E.src=f+"/"+i+".js?"+c+v,null!=(e=g.parentNode)&&e.insertBefore(E,g)}();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const c = getClientConfig();
  const col = c.theme.colors;
  const vars = {
    "--c-brand": col.brand,
    "--c-brand-contrast": col.brandContrast,
    "--c-accent": col.accent,
    "--c-accent-soft": col.accentSoft,
    "--c-accent-contrast": col.accentContrast,
    "--c-background": col.background,
    "--c-surface": col.surface,
    "--c-text": col.text,
    "--c-muted": col.mutedText,
    "--c-border": col.border,
    "--c-panel": col.panel ?? col.brand,
    "--c-panel-contrast": col.panelContrast ?? col.brandContrast,
    "--c-panel-accent": col.panelAccent ?? col.accentSoft,
    "--c-danger": col.danger ?? "#9b1c1c",
    "--c-action": col.action ?? col.brand,
    "--c-action-contrast": col.actionContrast ?? col.brandContrast,
    ...(col.paper
      ? {
          "--p-background": col.paper.background,
          "--p-surface": col.paper.surface,
          "--p-ink": col.paper.ink,
          "--p-text": col.paper.text,
          "--p-muted": col.paper.muted,
          "--p-border": col.paper.border,
          "--p-accent": col.paper.accent,
        }
      : {}),
    colorScheme: c.theme.mode === "dark" ? "dark" : "light",
  } as CSSProperties;

  return (
    // suppressHydrationWarning: the resume script below may add data-resuming before React loads.
    <html
      suppressHydrationWarning
      lang="en-GB"
      data-display={c.theme.fonts.display}
      data-body={c.theme.fonts.body}
      className={`${fontClasses(c.theme.fonts)} antialiased`}
      style={vars}
    >
      <head>
        {trackingEnabled ? <script dangerouslySetInnerHTML={{ __html: SST_SERVER_URL }} /> : null}
        {/* Google Tag Manager */}
        {trackingEnabled ? <script dangerouslySetInnerHTML={{ __html: GTM_HEAD }} /> : null}
        {/* End Google Tag Manager */}
      </head>
      <body className="min-h-dvh bg-canvas font-sans text-ink">
        {/* Google Tag Manager (noscript) */}
        {trackingEnabled ? (
          <noscript>
            <iframe
              src="https://load.sst.rhumtavern.co.uk/ns.html?id=GTM-PQFQ74JG"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        {/* End Google Tag Manager (noscript) */}
        <Script id="resume-funnel" strategy="beforeInteractive">
          {resumeScript(c.id)}
        </Script>
        {trackingEnabled ? <GtmNoScript tracking={c.tracking} /> : null}
        {children}
        {trackingEnabled ? <TrackingScripts tracking={c.tracking} /> : null}
      </body>
    </html>
  );
}
