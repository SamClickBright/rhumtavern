import type { ClientConfig } from "@/config/types";

/**
 * The Bank, 18 Wood Street, Old Town Swindon.
 *
 * Edit this file to change copy, images, colours, thresholds and contact
 * details. Secrets (GHL webhook URL, Meta CAPI token) go in env vars, never here.
 *
 * TO CONFIRM WITH THE CLIENT (assumptions until then):
 * - What "free private hire" involves (minimum spend? deposit?). The budget
 *   step asks about drinks and food spend, and the £250 minimum below is a guess.
 *   Nothing is marked not_suitable until that's confirmed.
 * - Callback days and times (Mon–Sat, afternoons and evenings assumed).
 * - Photos: the GHL media library only holds 378px-wide versions of the three
 *   real photos, so the occasion step uses small thumbnails ("rows"). Replace
 *   with real photos of The Bank, at least 1600px wide.
 * - A larger logo (SVG ideally). The current PNG is 119 × 128.
 */
const CDN = "https://assets.cdn.filesafe.space/XiW2RHEayKfTtIdPFE7q/media";

const PHOTO = {
  sparklers: { src: `${CDN}/6ac3cde27d735ea2a13dfa18.png`, alt: "Guest holding up a bottle with sparklers at The Bank" },
  friends: { src: `${CDN}/6ac3ff092c1c51a2ac71add2.png`, alt: "Three friends celebrating together at The Bank" },
  crowd: { src: `${CDN}/6ac3ff09b12649a5122bc00a.png`, alt: "Packed crowd with phones up for a live performer at The Bank" },
  // Darkened background art from the current page: fine behind text, too dark as a photo.
  bar: { src: `${CDN}/6ac3f0f9c478ac5535e87175.png`, alt: "Backlit bar with stools and shelves of bottles" },
};

const config: ClientConfig = {
  id: "the-bank",

  venue: {
    name: "The Bank",
    location: "Old Town, Swindon",
    timezone: "Europe/London",
    currency: "GBP",
    countryCode: "GB",
    phoneCountryCode: "44",
    websiteUrl: "https://hirethebankswindon.co.uk",
  },

  contact: {
    phone: "07902 527609",
    phoneHref: "+447902527609",
    email: "swindonthebank@gmail.com",
    address: "18 Wood Street, Swindon SN1 4AB",
  },

  branding: {
    logoLight: {
      src: `${CDN}/6ac3d0c65be7b18197879b12.png`,
      alt: "The Bank, Swindon",
      width: 119,
      height: 128,
    },
    // The logo has white lettering, and every background on this page is dark.
    logoDark: {
      src: `${CDN}/6ac3d0c65be7b18197879b12.png`,
      alt: "The Bank, Swindon",
      width: 119,
      height: 128,
    },
    favicon: `${CDN}/6ac3d0c65be7b18197879b12.png`,
    heroImage: PHOTO.crowd,
    headline: "Free private hire at The Bank",
    subheadline:
      "Birthdays, work parties and celebrations for 10 to 120 guests, in the heart of Old Town Swindon.",
    trustPoints: ["Free private hire", "10 – 120 guests", "Old Town, Swindon"],
    keyFacts: [
      { label: "Venue hire", value: "£0", highlight: true },
      { label: "Guests", value: "10 – 120" },
      { label: "Where", value: "18 Wood Street" },
    ],
    panelImage: { ...PHOTO.bar, position: "88% 50%" },
    reassurance: "It takes about a minute, and there's no fee to hire the venue.",
  },

  theme: {
    colors: {
      // Plum-black from the magenta-lit room, warm white, the logo's lily pink, brass.
      brand: "#FBF4EE",
      brandContrast: "#1C0D19",
      accent: "#F0609F",
      accentSoft: "#4F1D41",
      accentContrast: "#1C0D19",
      background: "#170A15",
      surface: "#231320",
      text: "#FBF4EE",
      mutedText: "#DCCBD6",
      border: "#4B3346",
      panel: "#10060E",
      panelContrast: "#FBF4EE",
      panelAccent: "#D9B26A",
      danger: "#FF9C9C",
    },
    fonts: { display: "bricolage", body: "bricolage" },
    mode: "dark",
    frame: "rounded",
  },

  funnel: {
    // Rows with thumbnails while only small photos exist. With real photos at
    // 800px+, switch to "cards" and split work and Christmas parties again.
    eventLayout: "rows",
    eventTypes: [
      {
        id: "birthday",
        label: "Birthday",
        description: "18ths, 21sts, 30ths and up",
        image: PHOTO.sparklers,
      },
      {
        id: "work-christmas",
        label: "Work or Christmas party",
        description: "Team nights and Christmas dos",
        image: { ...PHOTO.crowd, position: "35% 50%" },
      },
      {
        id: "celebration",
        label: "Celebration",
        description: "Engagements and anniversaries",
        image: PHOTO.friends,
      },
      {
        id: "other",
        label: "Something else",
        description: "Tell us on the call",
      },
    ],

    guestRanges: [
      { id: "under-10", label: "Under 10", description: "Just a few of you", min: 0, max: 9 },
      { id: "10-25", label: "10 – 25", description: "A small group", min: 10, max: 25 },
      { id: "26-50", label: "26 – 50", description: "A good crowd", min: 26, max: 50 },
      { id: "51-80", label: "51 – 80", description: "A big night", min: 51, max: 80 },
      { id: "81-120", label: "81 – 120", description: "A huge night", min: 81, max: 120 },
      { id: "120-plus", label: "More than 120", description: "Let's talk options", min: 121, max: null },
    ],

    timeframes: [
      { id: "0-4w", label: "In the next 4 weeks" },
      { id: "1-3m", label: "In 1 – 3 months" },
      { id: "3-6m", label: "In 3 – 6 months" },
      { id: "6m-plus", label: "More than 6 months away" },
      { id: "unsure", label: "Not sure yet", description: "Happy to be guided" },
    ],
    allowExactDate: true,

    // Hire is free, so this asks what the group will spend on drinks and food.
    budgetRanges: [
      { id: "under-250", label: "Under £250", min: 0, max: 249 },
      { id: "250-500", label: "£250 – £500", min: 250, max: 499 },
      { id: "500-1000", label: "£500 – £1,000", min: 500, max: 999 },
      { id: "1000-2500", label: "£1,000 – £2,500", min: 1000, max: 2499 },
      { id: "2500-plus", label: "£2,500+", min: 2500, max: null },
    ],

    callback: {
      weekdays: [1, 2, 3, 4, 5, 6],
      daysToShow: 6,
      slots: [
        { id: "afternoon", label: "Afternoon", description: "12pm – 5pm" },
        { id: "evening", label: "Evening", description: "5pm – 8pm" },
      ],
    },

    qualification: {
      minGuests: 10,
      maxGuests: 120,
      minBudget: 250,
      belowMinGuests: "needs_review",
      aboveMaxGuests: "needs_review",
      belowMinBudget: "needs_review",
      borderline: "needs_review",
      minLeadDays: 7,
      shortNotice: "needs_review",
    },

    outcomes: {
      qualified: {
        headline: "Thanks {firstName}, we've got your enquiry.",
        body: "We'll check your date and call you at the time you picked to start planning the night.",
      },
      needs_review: {
        headline: "Thanks {firstName}, we've got your enquiry.",
        body: "We'll look over your details and call you at the time you picked to talk through what's possible.",
      },
      not_suitable: {
        headline: "Thanks {firstName}.",
        body: "We've passed your details to the team and they'll be in touch if we can help.",
      },
    },

    stepCopy: {
      event: {
        title: "What's the occasion?",
        subtitle: "Pick one and we'll plan the night around it.",
      },
      guests: {
        title: "How many are coming?",
        subtitle: "A rough number is fine. We host groups of 10 to 120.",
      },
      date: {
        title: "When's the party?",
        subtitle: "Pick a rough time, or choose your date if you've got one.",
      },
      budget: {
        title: "Roughly what will your group spend on drinks and food?",
        subtitle: "There's no fee to hire the venue. This just helps us plan your night.",
      },
      callback: {
        title: "When can we give you a quick call?",
        subtitle: "Someone from The Bank will ring to check your date and talk through the night.",
      },
      contact: {
        title: "Who should we call?",
        subtitle: "Last step. We'll check your date and call you at the time you picked.",
      },
    },
  },

  tracking: {
    // From the current page: GTM loads through the server-side container on
    // load.events.hirethebankswindon.co.uk (it serves gtm.js), which also runs GA4.
    gtmId: "GTM-NBDMZC6D",
    gtmOrigin: "https://load.events.hirethebankswindon.co.uk",
    // Meta pixel 844937405091098 fires from GTM, so it isn't set here (it would
    // double count). Put it in META_PIXEL_ID for the Conversions API instead.
    conversionOutcomes: ["qualified", "needs_review"],
    capiSendHashedContact: true,
  },

  landing: {
    badges: [
      { icon: "wallet", label: "No venue hire fee" },
      { icon: "users", label: "10 – 120 guests" },
      { icon: "pin", label: "Old Town, Swindon" },
      { icon: "calendar", label: "Any day of the week" },
    ],
    about: {
      title: "Your party, our club, no hire fee",
      body: "The Bank is a late-night bar and club at 18 Wood Street, in the heart of Old Town. Bring your birthday, work party or celebration here and you get the venue, the atmosphere and the team, without paying to hire it.",
      image: PHOTO.crowd,
      features: [
        { icon: "wallet", title: "No venue hire fee", text: "Hire the venue for your event without a private-hire charge." },
        { icon: "users", title: "10 to 120 guests", text: "From a small group to a big celebration." },
        { icon: "calendar", title: "Any day of the week", text: "Any occasion, any day. Tell us what you're planning." },
        { icon: "pin", title: "In the middle of Old Town", text: "On Wood Street, easy for everyone to get to." },
      ],
    },
    howItWorks: {
      title: "Three steps to your night",
      steps: [
        { title: "Tell us about your party", text: "Six quick questions above. It takes about a minute." },
        { title: "We call you when it suits", text: "At the day and time you picked, to check your date." },
        { title: "Plan the night with us", text: "Talk through numbers, drinks, food and music with the team." },
      ],
    },
    faqs: {
      title: "Questions, answered",
      items: [
        {
          question: "Is private hire really free?",
          answer: "Yes, there's no fee to hire the venue. We'll talk through drinks and food for your group when we call.",
        },
        { question: "How many people can you host?", answer: "Groups from 10 to 120 guests." },
        {
          question: "What kind of events do you host?",
          answer: "Birthdays, work parties, Christmas parties and celebrations of all kinds, any day of the week.",
        },
        { question: "Where is The Bank?", answer: "18 Wood Street, Old Town, Swindon SN1 4AB." },
        {
          question: "When will I hear back?",
          answer: "We'll call you on the day and at the time you choose in the questions above.",
        },
      ],
    },
    visit: {
      title: "Find us in Old Town",
      text: "18 Wood Street, in the heart of Old Town Swindon.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Bank+18+Wood+Street+Swindon+SN1+4AB",
    },
  },

  seo: {
    title: "Free private hire in Swindon | The Bank, Old Town",
    description:
      "Host your birthday, work party or celebration at The Bank, 18 Wood Street, Old Town Swindon. Free private hire for 10 to 120 guests. Check your date in about a minute.",
    // This replaces the home page of a dedicated hire domain, so let it be found.
    noindex: false,
  },
};

export default config;
