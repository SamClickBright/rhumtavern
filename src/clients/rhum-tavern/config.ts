import type { ClientConfig, ImageAsset } from "@/config/types";

/**
 * Rhum Tavern, 48 Margaret Street, London W1W 8SE (2 minutes from Oxford Circus).
 *
 * Edit this file to change copy, images, colours, thresholds and contact
 * details. Secrets (GHL webhook URL, Meta CAPI token) go in env vars, never here.
 *
 * Sources: rhumtavern.com/venue-hire, the venue's Full Event Pack PDF (Nov 2025),
 * and the sales and onboarding calls (30 Nov / 1 Dec 2026).
 *
 * TO CONFIRM WITH THE CLIENT (assumptions until then):
 * - Room names. The event pack says Captain's Quarters 50 and Back Ship 80; on
 *   the calls the 80-guest room behind the bookcase (own bar, cloakroom, sound,
 *   DJ decks, TV) was called the Captain's Quarters. Copy follows the pack.
 * - Which photo shows which room (the space cards are a best guess).
 * - Deposit: the pack says 50% of the minimum spend; the call said a £100
 *   holding deposit. The page doesn't state either.
 * - The one hard stop: budgets under £1,500 (the lowest published minimum
 *   spend, Captain's Quarters Sun–Wed) see the exit screen instead of the form.
 * - Callback days and times (Mon–Sat, 10am–8pm assumed).
 * - Google rating "4.8" (said on the call; not shown on the page until it's checked).
 * - Photos are hotlinked from rhumtavern.com; the Instagram ones come from the
 *   site's feed cache and can disappear. Move them to the GHL media library.
 * - Timeframe labels name months: roll them forward each month.
 *
 * PAGE (16 Dec 2026): `funnel.mode: "card"`, the quote-style card over a hero
 * photo (as Boteco), with Rhum's own dark colours. No prices anywhere on the
 * page: the events manager gives figures on the call. Answer ids and labels
 * are unchanged, so the GHL dropdown values in the README still match.
 */

const WP = "https://rhumtavern.com/wp-content/uploads";

const PHOTO = {
  chandelier: {
    src: `${WP}/2025/11/Johnny-Stephens-Photography-43-0E8A5112-Edit-copy-2-scaled.jpg`,
    alt: "Candlelit room with a wheel chandelier, curtained booths and timber walls",
  },
  chandelierWide: {
    src: `${WP}/2025/12/Johnny-Stephens-Photography-44-0E8A5112-1-scaled.jpg`,
    alt: "Candlelit tables under a wheel chandelier, framed by drawn curtains",
  },
  longBar: {
    src: `${WP}/2025/12/Johnny-Stephens-Photography-28-0E8A5074-Edit-copy-1-scaled.jpg`,
    alt: "The long bar with high tables, candles and shelves of rum",
  },
  mainDeck: {
    src: `${WP}/2025/11/Johnny-Stephens-Photography-26-0E8A5070-Edit-copy-scaled.jpg`,
    alt: "The main deck: bar, booths and curtains in candlelight",
  },
  curtainedBar: {
    src: `${WP}/2025/11/Johnny-Stephens-Photography-4-0E8A5019-Edit-copy-scaled.jpg`,
    alt: "Curtained walkway along the bar towards the back of the ship",
  },
  barrels: {
    src: `${WP}/2025/11/Johnny-Stephens-Photography-9-0E8A5027-scaled.jpg`,
    alt: "Bar in front of a wall of rum barrels filled with bottles",
  },
  barrelBeams: {
    src: `${WP}/2025/04/Johnny-Stephens-Photography-6-0E8A5023-Edit-copy-scaled.jpg`,
    alt: "Shafts of light across a wall of rum barrels",
  },
  windowRoom: {
    src: `${WP}/2025/12/Johnny-Stephens-Photography-42-0E8A5107-1-scaled.jpg`,
    alt: "Room with leaded windows, curtains and candlelit tables",
  },
  windowBooths: {
    src: `${WP}/2025/12/Johnny-Stephens-Photography-34-0E8A5085-Edit-copy-1-scaled.jpg`,
    alt: "Leather booths beneath curtained windows",
  },
  daylight: {
    src: `${WP}/2025/11/Johnny-Stephens-Photography-37-0E8A5089-scaled.jpg`,
    alt: "Daylight streaming through the windows onto the tables",
  },
  kraken: {
    src: `${WP}/2026/01/EV-Kraken-RhumTavern-24Nov2025-0124-DB-3-1.jpg`,
    alt: "Kraken rum bottles displayed in an open treasure chest on moss",
  },
  // From the Instagram feed on rhumtavern.com (640px wide): fine for small tiles.
  firePerformer: {
    src: `${WP}/sb-instagram-feed-images/625883069_1906845790205253_1296734243735515868_nfull.webp`,
    alt: "Fire performer spinning a flaming tray at a party",
  },
  creators: {
    src: `${WP}/sb-instagram-feed-images/626711826_18113028928727750_796963396494599541_n.heicfull.webp`,
    alt: "Two guests in costume laughing together at a party",
  },
  flames: {
    src: `${WP}/sb-instagram-feed-images/629385689_18112702396727750_2323518478704155559_nfull.webp`,
    alt: "Bartender sending up a burst of flame behind the bar",
  },
} satisfies Record<string, ImageAsset>;

const SEVENROOMS = "https://www.sevenrooms.com/explore/rhumtavern/reservations/create/search/";
const WHATS_ON = "https://rhumtavern.com/whats-on-rhum-tavern-oxford-circus/";

const config: ClientConfig = {
  id: "rhum-tavern",

  venue: {
    name: "Rhum Tavern",
    location: "Oxford Circus, London",
    timezone: "Europe/London",
    currency: "GBP",
    countryCode: "GB",
    phoneCountryCode: "44",
    websiteUrl: "https://rhumtavern.com",
  },

  contact: {
    phone: "0330 221 1444",
    phoneHref: "+443302211444",
    // No call buttons before the enquiry: visitors enquire through the card.
    hidePhone: true,
    email: "info@rhumtavern.com",
    address: "48 Margaret Street, London W1W 8SE",
    instagramUrl: "https://www.instagram.com/rhumtavern/",
    facebookUrl: "https://www.facebook.com/rhumtavern",
  },

  branding: {
    // White script wordmark on transparent. The file is 1547 × 568; width and
    // height here are the largest display size, so phones don't fetch a 3840px image.
    logoLight: {
      src: `${WP}/2024/10/RhumTavern-logo-copy.png`,
      alt: "Rhum Tavern, Cocktails & Grill",
      width: 300,
      height: 110,
    },
    // Every background on this page is dark, so the white wordmark works everywhere.
    logoDark: {
      src: `${WP}/2024/10/RhumTavern-logo-copy.png`,
      alt: "Rhum Tavern, Cocktails & Grill",
      width: 300,
      height: 110,
    },
    favicon: `${WP}/2024/09/cropped-rlogo.png`,
    heroImage: PHOTO.chandelier,
    eyebrow: "Now booking January and the rest of 2027",
    // *Words* are underlined in the card layout.
    headline: "Hire a Hidden *Pirate Ship* Just Off Oxford Circus",
    subheadline:
      "Private hire for work parties, wedding receptions and birthdays, from 20 to 150 guests, two minutes from Oxford Circus.",
    trustPoints: ["Up to 150 guests", "2 minutes from Oxford Circus", "400+ rums and an open grill"],
    keyFacts: [
      { label: "Guests", value: "Up to 150", highlight: true },
      { label: "Oxford Circus", value: "2 min walk" },
    ],
    mark: "anchor",
    reassurance: "Takes under a minute",
    ctaTitle: "Get Your Private Hire Quote",
    ctaButton: "Get my quote",
    ctaText: "Planning a party? Get your quote in under a minute.",
  },

  theme: {
    colors: {
      // Candlelit hull: near-black timber and parchment. Candle-flame gold is
      // kept for the next thing to tap; prices and icons use parchment and
      // aged brass so they never compete with it.
      brand: "#F7EEDF",
      brandContrast: "#120C08",
      accent: "#A9875A",
      accentSoft: "#3A2816",
      accentContrast: "#120C08",
      background: "#0E0A07",
      surface: "#1A130D",
      text: "#EADFCB",
      mutedText: "#BDAC92",
      border: "#4A3B2D",
      panel: "#0A0705",
      panelContrast: "#F7EEDF",
      panelAccent: "#A9875A",
      danger: "#FF9F8C",
      action: "#F0B250",
      actionContrast: "#140D06",
      // The printed menus from the venue's event pack.
      paper: {
        background: "#EEE1C8",
        surface: "#F8F0DF",
        ink: "#1E140C",
        text: "#2E2117",
        muted: "#5E4A36",
        border: "#CBB592",
        accent: "#8A5A22",
      },
    },
    fonts: { display: "alegreya", body: "inter" },
    mode: "dark",
    frame: "rounded",
  },

  funnel: {
    // Questions in a card over the hero photo, one tap each (see README).
    mode: "card",
    eventLayout: "cards",
    eventTypes: [
      {
        id: "corporate",
        label: "Work party or corporate event",
        emoji: "💼",
        description: "Team nights, client events, late Christmas parties",
        image: PHOTO.longBar,
      },
      {
        id: "wedding",
        label: "Wedding reception",
        emoji: "💍",
        description: "Receptions, engagements and anniversaries",
        image: PHOTO.chandelierWide,
      },
      {
        id: "birthday",
        label: "Birthday or celebration",
        emoji: "🎉",
        description: "Milestones, surprises and leaving dos",
        image: PHOTO.barrels,
      },
      {
        id: "launch",
        label: "Launch or brand event",
        emoji: "🚀",
        description: "Product launches, press and creator nights",
        image: PHOTO.kraken,
      },
      {
        id: "other",
        label: "Something else",
        emoji: "✨",
        description: "Daytime events, kids' parties, filming and more",
      },
    ],

    // Descriptions point to the space that fits, so guests can self-select.
    guestRanges: [
      { id: "under-20", label: "Under 20", emoji: "👥", description: "A small group", min: 0, max: 19 },
      { id: "20-50", label: "20 – 50", emoji: "🍻", description: "Fits the Captain's Quarters", min: 20, max: 50 },
      { id: "51-80", label: "51 – 80", emoji: "🎊", description: "Fits the Back Ship", min: 51, max: 80 },
      { id: "81-150", label: "81 – 150", emoji: "🏴‍☠️", description: "Exclusive use of the whole venue", min: 81, max: 150 },
      { id: "150-plus", label: "More than 150", emoji: "🚢", description: "Let's talk it through", min: 151, max: null },
    ],

    // Campaign focus is January and 2027 (onboarding call, 1 Dec 2026).
    // Month names go stale: roll these forward each month and keep ids stable.
    timeframes: [
      { id: "dec-2026", label: "This December", emoji: "🎄", crmLabel: "December 2026", description: "Only a few dates left" },
      { id: "jan-2027", label: "January 2027", emoji: "🥂" },
      { id: "feb-mar-2027", label: "February or March", emoji: "📅", crmLabel: "February - March 2027" },
      { id: "apr-jun-2027", label: "April to June", emoji: "🌸", crmLabel: "April - June 2027" },
      { id: "later-2027", label: "Later in 2027", emoji: "🗓️", crmLabel: "July - December 2027" },
      { id: "unsure", label: "Not sure yet", emoji: "🤔", description: "Happy to be guided" },
    ],
    allowExactDate: true,

    // Spend on food and drink. Under £1,500 is below every evening minimum, so
    // it ends the funnel (see `exit`). Labels are GHL dropdown values: keep them.
    budgetRanges: [
      { id: "under-1500", label: "Under £1,500", emoji: "🍹", min: 0, max: 1499 },
      { id: "1500-3000", label: "£1,500 – £3,000", emoji: "🍾", min: 1500, max: 2999 },
      { id: "3000-6000", label: "£3,000 – £6,000", emoji: "🥂", min: 3000, max: 5999 },
      { id: "6000-10000", label: "£6,000 – £10,000", emoji: "🍸", min: 6000, max: 9999 },
      { id: "10000-plus", label: "£10,000+", emoji: "👑", min: 10000, max: null },
    ],

    callback: {
      // The card asks only the time ("Any time" is added); GHL gets callback_day "Any day".
      optional: true,
      weekdays: [1, 2, 3, 4, 5, 6],
      daysToShow: 6,
      // `until` hides a slot for "today" once it has ended.
      slots: [
        { id: "morning", label: "Morning", emoji: "☕", description: "10am – 12pm", until: 12 },
        { id: "afternoon", label: "Afternoon", emoji: "☀️", description: "12pm – 5pm", until: 17 },
        { id: "evening", label: "Evening", emoji: "🌙", description: "5pm – 8pm", until: 20 },
      ],
    },

    qualification: {
      minGuests: 20,
      maxGuests: 150,
      minBudget: 1500,
      belowMinGuests: "needs_review",
      aboveMaxGuests: "needs_review",
      // The one hard stop: with `exit` set, this ends the funnel at the budget step.
      belowMinBudget: "not_suitable",
      borderline: "needs_review",
      minLeadDays: 7,
      shortNotice: "needs_review",
    },

    exit: {
      headline: "Private hire starts from £1,500",
      body: "That's the lowest spend on food and drink for a private space. For a smaller budget, book a table for your group, or join one of our cocktail masterclasses or rum tastings.",
      actions: [
        { label: "Book a table", href: SEVENROOMS },
        { label: "See what's on", href: WHATS_ON },
      ],
    },

    outcomes: {
      qualified: {
        headline: "Thanks {firstName}, your enquiry is in.",
        body: "Our events manager will check your date and call you with your quote, and talk through the spaces, menus and drinks.",
      },
      needs_review: {
        headline: "Thanks {firstName}, your enquiry is in.",
        body: "Our events manager will look over your details and call you to talk through what's possible.",
      },
      not_suitable: {
        headline: "Thanks {firstName}.",
        body: "We've passed your details to our events team and they'll be in touch if we can help.",
      },
    },

    stepCopy: {
      event: { title: "What are you planning?", subtitle: "Tap one to start." },
      guests: { title: "How many guests?", subtitle: "A rough number is fine." },
      date: { title: "When is it?", subtitle: "A rough month is fine." },
      budget: {
        title: "What's your rough budget?",
        subtitle: "For food and drink on the night. There's no fee to hire the space.",
      },
      callback: {
        title: "When's best to call you?",
        subtitle: "Our events manager will call to check your date.",
      },
      contact: {
        title: "Who should we call?",
        subtitle: "Last step. We'll check your date and call you with your quote.",
      },
    },
    submitLabel: "Get my quote",
  },

  tracking: {
    // ClickBright is creating a new pixel for private hire (sales call, 30 Nov).
    // Add the GTM container or pixel id here once it exists. If the pixel loads
    // through GTM, leave metaPixelId out and set META_PIXEL_ID for CAPI instead.
    conversionOutcomes: ["qualified", "needs_review"],
    capiSendHashedContact: true,
  },

  landing: {
    badges: [
      { icon: "users", label: "Up to 150 guests" },
      { icon: "pin", label: "2 minutes from Oxford Circus" },
      { icon: "glass", label: "400+ rums and an open grill" },
    ],

    howItWorks: {
      title: "From enquiry to your night",
      steps: [
        {
          title: "Answer a few quick questions",
          text: "Under a minute: the occasion, your numbers, when, and the best time to call.",
        },
        {
          title: "We call you with a quote",
          text: "Our events manager checks your date and talks you through the spaces, menus and drinks.",
        },
        {
          title: "Book your night",
          text: "Come for a viewing first if you like. We then sort menus, pre-orders and the details.",
        },
      ],
    },

    about: {
      title: "A 1650s pirate ship, hidden in the West End",
      body: "Rhum Tavern is built as the hull of The Inferno, a ship from the golden age of piracy: candlelit timber, curtained booths, a wall of rum barrels and an open grill. Hire a private room behind a hidden bookcase, or take over the whole ship.",
      image: PHOTO.barrelBeams,
      features: [
        {
          icon: "glass",
          title: "Your own bar and cloakroom",
          text: "The private back space has its own bar, sound system and cloakroom.",
          image: PHOTO.longBar,
        },
        {
          icon: "music",
          title: "DJ decks, screen and mic",
          text: "Bring your own DJ or book ours. Use the screen and microphone for speeches, presentations or karaoke.",
          image: PHOTO.firePerformer,
        },
        {
          icon: "sparkle",
          title: "Cocktails named for your night",
          text: "We'll rename the menu for your event, like his-and-hers cocktails for a wedding.",
          image: PHOTO.flames,
        },
        {
          icon: "users",
          title: "One events manager",
          text: "From your first call to pre-orders, menus and the little requests that make the night.",
          image: PHOTO.chandelierWide,
        },
      ],
    },

    // Shown with capacity and photo only: no prices on the page.
    spaces: {
      title: "Choose your space",
      intro: "Three private spaces by night, and the whole ship by day.",
      items: [
        {
          name: "Captain's Quarters",
          capacity: "Up to 50 guests",
          description: "An intimate private room for birthdays, dinners and smaller team nights.",
          image: PHOTO.windowBooths,
        },
        {
          name: "Back Ship",
          capacity: "Up to 80 guests",
          description: "The back of the ship for bigger parties, with room to dance and space for a DJ.",
          image: PHOTO.windowRoom,
        },
        {
          name: "Full Venue",
          capacity: "Up to 150 guests",
          description: "Exclusive use of the whole ship, from the main deck to the Captain's Quarters.",
          image: PHOTO.mainDeck,
        },
        {
          name: "Daytime Hire",
          capacity: "Up to 150 guests",
          description: "The whole venue by day for brunches, meetings, lunches, filming and kids' parties.",
          image: PHOTO.daylight,
        },
      ],
    },

    addOns: {
      title: "Entertainment for a pirate ship",
      intro: "Add a performer, a band or our resident DJ. We'll talk you through it on the call.",
      items: [
        { emoji: "🔥", name: "Fire breather" },
        { emoji: "🏴‍☠️", name: "Pirate band", text: "Four-piece" },
        { emoji: "🎧", name: "Resident DJ" },
        { emoji: "🎸", name: "Resident band", text: "Two-piece" },
        { emoji: "💃", name: "Burlesque dancer" },
        { emoji: "🎩", name: "Magician" },
        { emoji: "🐍", name: "Snake charmer" },
        { emoji: "🌙", name: "Late licence", text: "Open until 4am" },
      ],
    },

    // The first photo also fills the closing call to action, so it must be full size.
    gallery: {
      title: "Nights aboard The Inferno",
      images: [PHOTO.curtainedBar, PHOTO.firePerformer, PHOTO.flames, PHOTO.creators, PHOTO.barrels, PHOTO.chandelier],
    },

    faqs: {
      title: "Before you book",
      items: [
        {
          question: "Is there a hire fee?",
          answer: "Not for the evening spaces. Your group spends an agreed amount on food and drink during the event instead. We'll give you the figure for your date when we call.",
        },
        {
          question: "How many people can you host?",
          answer: "Up to 50 in the Captain's Quarters, 80 in the Back Ship and 150 with the whole venue, by evening or by day.",
        },
        {
          question: "Can we bring our own DJ?",
          answer: "Yes. DJ decks are there for your own DJ, or book our resident DJ. There's also a screen and microphone for speeches, presentations and karaoke.",
        },
        {
          question: "Can we have our own cocktail menu?",
          answer: "Yes. We can rename cocktails for your event, from his-and-hers drinks at a wedding to a company-branded menu.",
        },
        {
          question: "How late can we stay?",
          answer: "Ask about our late licence: we can stay open until 4am.",
        },
        {
          question: "Do you cater for dietary needs?",
          answer: "Every menu includes vegetarian dishes. Tell us about allergies and dietary needs when we call and we'll plan around them.",
        },
        {
          question: "Do you host kids' parties?",
          answer: "Yes, as daytime events, with food from the grill and mocktails served in tankards.",
        },
        {
          question: "Can we come and see the venue first?",
          answer: "Of course. We'll arrange a viewing when we call you.",
        },
      ],
    },

    visit: {
      title: "48 Margaret Street, W1",
      text: "Two minutes' walk from Oxford Circus, close to Soho, Fitzrovia and Regent Street.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Rhum+Tavern+48+Margaret+Street+London+W1W+8SE",
    },
  },

  seo: {
    title: "Private Hire near Oxford Circus | Rhum Tavern",
    description:
      "Hire London's hidden pirate-ship bar for work parties, wedding receptions and birthdays. Private spaces for 50, 80 or 150 guests, 2 minutes from Oxford Circus. Check your date in about a minute.",
    // Paid-traffic page: keep it out of search so it doesn't compete with the
    // venue's own SEO work on rhumtavern.com.
    noindex: true,
  },
};

export default config;
