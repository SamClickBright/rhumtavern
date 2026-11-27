import type { ClientConfig } from "@/config/types";

/**
 * The Garden Suite, Pontlliw (Swansea).
 *
 * Edit this file to change copy, images, colours, thresholds and contact
 * details. Secrets (GHL webhook URL, Meta CAPI token) go in env vars, never here.
 */
const CDN = "https://assets.cdn.filesafe.space/yKco6soz3SOFLlSf4CqY/media";
const FILES = "https://files.leadconnectorhq.com/file";

const config: ClientConfig = {
  id: "garden-suite",

  venue: {
    name: "The Garden Suite",
    location: "Pontlliw, Swansea",
    timezone: "Europe/London",
    currency: "GBP",
    countryCode: "GB",
    phoneCountryCode: "44",
    websiteUrl: "https://hiregardensuite.co.uk",
    privacyPolicyUrl: "https://hiregardensuite.co.uk/privacy-policy",
  },

  contact: {
    phone: "01792 981444",
    phoneHref: "+441792981444",
    email: "events@gardensuite.co.uk",
    address: "Bryntirion Road, Swansea SA4 9DY",
    instagramUrl: "https://www.instagram.com/",
    facebookUrl: "https://www.facebook.com/",
  },

  branding: {
    logoLight: {
      src: "/clients/garden-suite/logo-light.svg",
      alt: "The Garden Suite, Pontlliw",
      width: 640,
      height: 340,
    },
    logoDark: {
      src: "/clients/garden-suite/logo-dark.svg",
      alt: "The Garden Suite, Pontlliw",
      width: 640,
      height: 340,
    },
    favicon: "/clients/garden-suite/icon.svg",
    heroImage: {
      src: `${FILES}/6b0024e4d50d9db79618fe19/gs-n-gal9b.jpg`,
      alt: "The Garden Suite function room dressed with blossom trees and round tables",
    },
    eyebrow: "Now taking 2026 & 2027 enquiries",
    headline: "Your private *garden venue* in Swansea",
    subheadline:
      "Wedding receptions, celebrations and corporate events for up to 140 guests. Answer six quick questions and we'll check your date.",
    trustPoints: [
      "Seats up to 140 guests",
      "Private gardens all around",
      "Bring your own DJ and décor",
      "Packages built around your budget",
    ],
    reassurance: "Takes under 2 minutes · No obligation · We reply within one working day",
  },

  theme: {
    colors: {
      brand: "#062111",
      brandContrast: "#FAF7EE",
      accent: "#C9A15E",
      accentSoft: "#EAD5A6",
      accentContrast: "#062111",
      background: "#FAF7EE",
      surface: "#FFFFFF",
      text: "#132419",
      mutedText: "#56635A",
      border: "#E3DCCB",
    },
    fonts: { display: "cormorant", body: "manrope" },
  },

  funnel: {
    eventTypes: [
      {
        id: "wedding",
        label: "Wedding reception",
        description: "Receptions & evening parties",
        image: {
          src: `${CDN}/6aec707bad7ec4802b98da80.jpg`,
          alt: "Round tables dressed for a wedding reception",
        },
        // Example per-event override:
        // minBudget: 4000,
      },
      {
        id: "birthday",
        label: "Birthday or anniversary",
        description: "18ths to golden anniversaries",
        image: {
          src: `${FILES}/6afed5459463e8125427f320/gs-new-birthday.jpg`,
          alt: "Place setting with a folded napkin",
        },
      },
      {
        id: "corporate",
        label: "Corporate event",
        description: "Launches, conferences, away days",
        image: {
          src: `${FILES}/6afed5450c162467869b0cf3/gs-new-corporate.jpg`,
          alt: "Glass conservatory facade of the Garden Suite",
        },
      },
      {
        id: "christmas",
        label: "Christmas party",
        description: "Teams, families and friends",
        image: {
          src: `${FILES}/6b0021108b5100b36a232177/gs-n-christmas.jpg`,
          alt: "Lamp post glowing on the terrace at dusk",
        },
      },
      {
        id: "engagement",
        label: "Engagement party",
        description: "Drinks, canapés and the gardens",
        image: {
          src: `${FILES}/6afed545306ac23751fcdcf7/gs-new-engagement.jpg`,
          alt: "Gardens and fountain at golden hour",
        },
      },
      {
        id: "christening",
        label: "Christening or naming day",
        description: "Family lunch or afternoon tea",
        image: {
          src: `${FILES}/6aec707ce322309abfda8857/gs-09-inset.jpg`,
          alt: "Sage chair sash tied on a gilt chair",
        },
      },
      {
        id: "other",
        label: "Something else",
        description: "Tell us on the call",
      },
    ],

    guestRanges: [
      { id: "under-30", label: "Under 30", description: "An intimate gathering", min: 0, max: 29 },
      { id: "30-60", label: "30 – 60", description: "A relaxed celebration", min: 30, max: 60 },
      { id: "61-100", label: "60 – 100", description: "A full party", min: 61, max: 100 },
      { id: "101-140", label: "100 – 140", description: "A big celebration", min: 101, max: 140 },
      { id: "140-plus", label: "More than 140", description: "Let's talk options", min: 141, max: null },
    ],

    timeframes: [
      { id: "0-3m", label: "In the next 3 months" },
      { id: "3-6m", label: "In 3 – 6 months" },
      { id: "6-12m", label: "In 6 – 12 months" },
      { id: "12m-plus", label: "More than a year away" },
      { id: "unsure", label: "Not sure yet", description: "Happy to be guided" },
    ],
    allowExactDate: true,

    budgetRanges: [
      { id: "under-2k", label: "Under £2,000", min: 0, max: 1999 },
      { id: "2k-5k", label: "£2,000 – £5,000", min: 2000, max: 4999 },
      { id: "5k-10k", label: "£5,000 – £10,000", min: 5000, max: 9999 },
      { id: "10k-plus", label: "£10,000+", min: 10000, max: null },
    ],

    callback: {
      weekdays: [1, 2, 3, 4, 5, 6],
      daysToShow: 6,
      slots: [
        { id: "morning", label: "Morning", description: "9am – 12pm" },
        { id: "afternoon", label: "Afternoon", description: "12pm – 5pm" },
        { id: "evening", label: "Evening", description: "5pm – 7pm" },
      ],
    },

    qualification: {
      minGuests: 30,
      maxGuests: 140,
      minBudget: 2000,
      belowMinGuests: "needs_review",
      aboveMaxGuests: "needs_review",
      belowMinBudget: "not_suitable",
      borderline: "needs_review",
      minLeadDays: 14,
      shortNotice: "needs_review",
    },

    outcomes: {
      qualified: {
        headline: "Thank you, {firstName}. We'd love to host you.",
        body: "Your enquiry is with our events team. We'll call you at the time you picked to check your date and start shaping your package.",
      },
      needs_review: {
        headline: "Thank you, {firstName}. We've got your enquiry.",
        body: "Our events team will look over your details and call you within one working day to talk through what's possible.",
      },
      not_suitable: {
        headline: "Thank you, {firstName}.",
        body: "Our packages usually start from around £2,000, so we may not be the right fit this time. We've passed your details to the team and they'll be in touch if we can help.",
      },
    },
  },

  tracking: {
    // Found on the current site: GA4 runs through server-side GTM at
    // https://load.sst.hiregardensuite.co.uk. Add the web container id here.
    gtmId: "",
    gtmOrigin: "",
    // Pixel 1157625476942717 is on the current site. Only set it here if it is
    // not also fired from GTM.
    metaPixelId: "1157625476942717",
    conversionOutcomes: ["qualified", "needs_review"],
    capiSendHashedContact: true,
  },

  seo: {
    title: "Check availability | The Garden Suite, Swansea",
    description:
      "Private garden venue in Pontlliw, Swansea for wedding receptions, celebrations and corporate events. Check your date in under two minutes.",
    noindex: true,
  },
};

export default config;
