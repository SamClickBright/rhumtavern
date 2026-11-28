/**
 * Shape of a client (venue) config file.
 *
 * Everything a venue might want to change lives in `src/clients/<client-id>/config.ts`.
 * Nothing in here is secret: the GHL webhook URL and API tokens live in environment
 * variables only (see `.env.example`).
 */

export type LeadOutcome = "qualified" | "needs_review" | "not_suitable";

export type FunnelStepId = "event" | "guests" | "date" | "budget" | "callback" | "contact";

/** Serif display faces, plus Bricolage: a heavy, slightly condensed grotesque for nightlife venues. */
export type DisplayFont = "newsreader" | "cormorant" | "playfair" | "fraunces" | "bricolage";
export type BodyFont = "hanken" | "manrope" | "inter" | "dm-sans" | "bricolage";

export interface ImageAsset {
  /** Absolute URL, or a path under /public (e.g. "/clients/acme/hero.jpg"). */
  src: string;
  alt: string;
  /** CSS object-position for crops, e.g. "80% 40%". Defaults to the centre. */
  position?: string;
}

/** One line of the statement-style panel, e.g. { label: "Venue hire", value: "£0" }. */
export interface KeyFact {
  label: string;
  value: string;
  /** Set the value in the accent colour and show this line on phones too. */
  highlight?: boolean;
}

export interface EventTypeOption {
  /** Stable id sent to GHL. Lowercase, no spaces. Don't change once live. */
  id: string;
  label: string;
  /** Short line shown under the label. */
  description?: string;
  /** Photo card. Leave out for a compact text option (e.g. "Something else"). */
  image?: ImageAsset;
  /** Optional per-event thresholds that override the venue defaults. */
  minGuests?: number;
  maxGuests?: number;
  minBudget?: number;
}

/** A bucket the guest picks, e.g. "60 – 100 guests". `max: null` = open ended. */
export interface RangeOption {
  id: string;
  label: string;
  description?: string;
  min: number;
  max: number | null;
}

export interface TimeframeOption {
  id: string;
  label: string;
  description?: string;
  /** Force an outcome for this answer, e.g. "just browsing" → needs_review. */
  outcome?: LeadOutcome;
}

export interface CallbackSlot {
  id: string;
  label: string;
  /** e.g. "9am – 12pm" */
  description: string;
}

export interface OutcomeCopy {
  /** `{firstName}` is replaced with the guest's first name. */
  headline: string;
  body: string;
}

export interface QualificationRules {
  /** Smallest party the venue wants to host. */
  minGuests: number;
  /** Venue capacity. */
  maxGuests: number;
  /** Lowest total spend (venue currency) the venue wants to take. */
  minBudget: number;
  /** Outcome when the whole guest range is below `minGuests`. */
  belowMinGuests: LeadOutcome;
  /** Outcome when the whole guest range is above `maxGuests`. */
  aboveMaxGuests: LeadOutcome;
  /** Outcome when the whole budget range is below `minBudget`. */
  belowMinBudget: LeadOutcome;
  /**
   * Outcome when a range straddles a threshold (e.g. "£2k – £5k" with a £3k
   * minimum). Usually `needs_review`.
   */
  borderline: LeadOutcome;
  /** Exact dates closer than this many days are treated as short notice. */
  minLeadDays: number;
  shortNotice: LeadOutcome;
}

export type InfoIcon =
  | "users"
  | "car"
  | "leaf"
  | "music"
  | "utensils"
  | "wallet"
  | "pin"
  | "sparkle"
  | "calendar"
  | "clock"
  | "phone";

/**
 * Short venue information shown below the funnel. Every block is optional and
 * only renders when present. Keep it brief: the funnel is the main event.
 */
export interface LandingContent {
  /** Band of 3 – 4 short facts right under the funnel. */
  badges?: { icon: InfoIcon; label: string }[];
  about?: {
    eyebrow?: string;
    title: string;
    body: string;
    image: ImageAsset;
    features: { icon: InfoIcon; title: string; text: string }[];
  };
  howItWorks?: { title: string; steps: { title: string; text: string }[] };
  gallery?: { title: string; images: ImageAsset[] };
  faqs?: { title: string; items: { question: string; answer: string }[] };
  visit?: { title: string; text: string; mapUrl?: string };
}

export interface ClientConfig {
  /** Must match the folder name and the CLIENT_ID env var. */
  id: string;

  venue: {
    name: string;
    /** Short location line, e.g. "Pontlliw, Swansea". */
    location: string;
    /** IANA timezone used for callback days, e.g. "Europe/London". */
    timezone: string;
    /** ISO 4217, used for Meta CAPI. */
    currency: string;
    /** ISO 3166-1 alpha-2, e.g. "GB". */
    countryCode: string;
    /** Dialling code without "+", used to normalise local numbers, e.g. "44". */
    phoneCountryCode: string;
    /** Main website, used for "Back to website" links. */
    websiteUrl: string;
    /** The venue's own privacy policy. Leave out to use the built-in /privacy page. */
    privacyPolicyUrl?: string;
    /** Legal name of the business, shown on the built-in privacy page. Defaults to `name`. */
    legalName?: string;
  };

  contact: {
    /** Display format, e.g. "01792 981444". */
    phone: string;
    /** E.164 for tel: links, e.g. "+441792981444". */
    phoneHref: string;
    email: string;
    address?: string;
    instagramUrl?: string;
    facebookUrl?: string;
  };

  branding: {
    /** Logo for dark backgrounds (over photography). */
    logoLight: ImageAsset & { width: number; height: number };
    /** Logo for light backgrounds. */
    logoDark: ImageAsset & { width: number; height: number };
    favicon?: string;
    heroImage: ImageAsset;
    /** Small pill above the headline, e.g. "Now taking 2026 & 2027 enquiries". */
    eyebrow?: string;
    /** Headline. Wrap words in *asterisks* to render them in the accent italic. */
    headline: string;
    subheadline: string;
    /** Short trust points shown beside the funnel (3 – 4 work best). */
    trustPoints: string[];
    /**
     * Statement-style facts shown in the desktop panel instead of the arched
     * photo and trust points (lines marked `highlight` also show on phones).
     * Use it when the venue's photos are too small for the big arch.
     */
    keyFacts?: KeyFact[];
    /** Dark atmospheric photo behind the desktop panel (used with `keyFacts`). */
    panelImage?: ImageAsset;
    /** Small reassurance line under the funnel. */
    reassurance: string;
  };

  theme: {
    colors: {
      /** Deep brand colour: photo overlays, headings, dark buttons. */
      brand: string;
      /** Text colour on top of `brand`. */
      brandContrast: string;
      /** Precious accent, used sparingly: progress, keylines, small marks. */
      accent: string;
      /** Quiet tint for selected options and highlights (sage for the Garden Suite). */
      accentSoft: string;
      /** Text colour on top of `accent`. */
      accentContrast: string;
      /** Page background. */
      background: string;
      /** Card / tile background. */
      surface: string;
      text: string;
      mutedText: string;
      border: string;
      /** Background of the side panel and footer bands. Defaults to `brand`. */
      panel?: string;
      /** Text on `panel`. Defaults to `brandContrast`. */
      panelContrast?: string;
      /** Icons and links on `panel`. Defaults to `accentSoft`. */
      panelAccent?: string;
      /** Error text. Defaults to a dark red that suits light backgrounds. */
      danger?: string;
    };
    fonts: { display: DisplayFont; body: BodyFont };
    /** "dark" for a dark page background: native controls follow. Defaults to "light". */
    mode?: "light" | "dark";
    /** Frame for photos below the funnel: the arched window, or a plain rounded frame. */
    frame?: "arch" | "rounded";
  };

  funnel: {
    eventTypes: EventTypeOption[];
    /**
     * "cards": big photo cards, two per row (needs photos at least ~800px wide).
     * "rows": one option per row with a small thumbnail, for small photos.
     * Defaults to "cards".
     */
    eventLayout?: "cards" | "rows";
    guestRanges: RangeOption[];
    timeframes: TimeframeOption[];
    /** Show an "I have a date" option that reveals a date picker. */
    allowExactDate: boolean;
    budgetRanges: RangeOption[];
    callback: {
      /** Days the team makes calls. 0 = Sunday … 6 = Saturday. */
      weekdays: number[];
      /** How many upcoming call days to offer. */
      daysToShow: number;
      slots: CallbackSlot[];
    };
    qualification: QualificationRules;
    outcomes: Record<LeadOutcome, OutcomeCopy>;
    /** Optional overrides for each question's title and subtitle. */
    stepCopy?: Partial<Record<FunnelStepId, { title: string; subtitle: string }>>;
  };

  tracking: {
    /** e.g. "GTM-XXXXXXX". Leave empty to skip GTM. */
    gtmId?: string;
    /**
     * First-party / server-side GTM origin, e.g. "https://sst.example.com".
     * Defaults to https://www.googletagmanager.com.
     */
    gtmOrigin?: string;
    /**
     * Only set this if the pixel is NOT already loaded through GTM, otherwise
     * every event is counted twice.
     */
    metaPixelId?: string;
    /** Consent Mode v2 default sent before GTM loads. Omit to leave it to your CMP. */
    consentDefault?: "granted" | "denied";
    /** Which outcomes count as a conversion (Meta `Lead`, GTM `generate_lead`). */
    conversionOutcomes: LeadOutcome[];
    /**
     * Send SHA-256 hashed email / phone / name to the Meta Conversions API to
     * improve match rates. Raw values never leave the server. Set false if the
     * venue's privacy policy doesn't cover it.
     */
    capiSendHashedContact: boolean;
  };

  /** Venue information shown below the funnel. */
  landing?: LandingContent;

  seo: {
    title: string;
    description: string;
    /** Paid-traffic landing pages are usually kept out of search results. */
    noindex: boolean;
  };
}
