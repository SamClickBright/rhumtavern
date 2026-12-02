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
    src: `${WP}/2025/04/Johnny-Stephens-Photography-6-0E8A5023-Edit-copy-scaled.jpg.webp`,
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
    src: `${WP}/2026/01/EV-Kraken-RhumTavern-24Nov2025-0124-DB-3-1.jpg.webp`,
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
    favicon: `${WP}/2024/09/cropped-rlogo.png.webp`,
    heroImage: PHOTO.chandelier,
    eyebrow: "Now booking January and the rest of 2027",
    headline: "Hire a hidden pirate ship, just off Oxford Circus",
    subheadline:
      "Private hire for work parties, wedding receptions and birthdays: a private room for 50, the back ship for 80, or the whole venue for 150.",
    trustPoints: ["Up to 150 guests", "2 minutes from Oxford Circus", "400+ rums and an open grill"],
    keyFacts: [
      { label: "Private hire from", value: "£1,500", highlight: true },
      { label: "Guests", value: "Up to 150" },
      { label: "Oxford Circus", value: "2 min walk" },
    ],
    mark: "anchor",
    reassurance: "Six quick questions, about a minute. No obligation to book.",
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
    fonts: { display: "alegreya", body: "alegreya-sans" },
    mode: "dark",
    frame: "rounded",
  },

  funnel: {
    eventLayout: "cards",
    eventTypes: [
      {
        id: "corporate",
        label: "Work party or corporate event",
        description: "Team nights, client events, late Christmas parties",
        image: PHOTO.longBar,
      },
      {
        id: "wedding",
        label: "Wedding reception",
        description: "Receptions, engagements and anniversaries",
        image: PHOTO.chandelierWide,
      },
      {
        id: "birthday",
        label: "Birthday or celebration",
        description: "Milestones, surprises and leaving dos",
        image: PHOTO.barrels,
      },
      {
        id: "launch",
        label: "Launch or brand event",
        description: "Product launches, press and creator nights",
        image: PHOTO.kraken,
      },
      {
        id: "other",
        label: "Something else",
        description: "Daytime events, kids' parties, filming and more",
      },
    ],

    // Descriptions point to the space that fits, so guests can self-select.
    guestRanges: [
      { id: "under-20", label: "Under 20", description: "A small group", min: 0, max: 19 },
      { id: "20-50", label: "20 – 50", description: "Fits the Captain's Quarters", min: 20, max: 50 },
      { id: "51-80", label: "51 – 80", description: "Fits the Back Ship", min: 51, max: 80 },
      { id: "81-150", label: "81 – 150", description: "Exclusive use of the whole venue", min: 81, max: 150 },
      { id: "150-plus", label: "More than 150", description: "Let's talk it through", min: 151, max: null },
    ],

    // Campaign focus is January and 2027 (onboarding call, 1 Dec 2026).
    // Month names go stale: roll these forward each month and keep ids stable.
    timeframes: [
      { id: "dec-2026", label: "This December", crmLabel: "December 2026", description: "Only a few dates left" },
      { id: "jan-2027", label: "January 2027" },
      { id: "feb-mar-2027", label: "February or March", crmLabel: "February - March 2027" },
      { id: "apr-jun-2027", label: "April to June", crmLabel: "April - June 2027" },
      { id: "later-2027", label: "Later in 2027", crmLabel: "July - December 2027" },
      { id: "unsure", label: "Not sure yet", description: "Happy to be guided" },
    ],
    allowExactDate: true,

    // Minimum spend on food and drink. Under £1,500 is below every published
    // evening minimum, so it ends the funnel (see `exit`).
    budgetRanges: [
      { id: "under-1500", label: "Under £1,500", description: "Below our private-hire minimum", min: 0, max: 1499 },
      { id: "1500-3000", label: "£1,500 – £3,000", description: "Captain's Quarters, or the Back Ship midweek", min: 1500, max: 2999 },
      { id: "3000-6000", label: "£3,000 – £6,000", description: "Back Ship any night, or the whole venue Sun – Wed", min: 3000, max: 5999 },
      { id: "6000-10000", label: "£6,000 – £10,000", description: "The whole venue, any night", min: 6000, max: 9999 },
      { id: "10000-plus", label: "£10,000+", description: "Whole venue with premium packages and entertainment", min: 10000, max: null },
    ],

    callback: {
      weekdays: [1, 2, 3, 4, 5, 6],
      daysToShow: 6,
      // `until` hides a slot for "today" once it has ended.
      slots: [
        { id: "morning", label: "Morning", description: "10am – 12pm", until: 12 },
        { id: "afternoon", label: "Afternoon", description: "12pm – 5pm", until: 17 },
        { id: "evening", label: "Evening", description: "5pm – 8pm", until: 20 },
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
      body: "That's our lowest minimum spend on food and drink, for the Captain's Quarters from Sunday to Wednesday. For a smaller budget, book a table for your group, or join one of our cocktail masterclasses or rum tastings instead.",
      actions: [
        { label: "Book a table", href: SEVENROOMS },
        { label: "See what's on", href: WHATS_ON },
      ],
    },

    outcomes: {
      qualified: {
        headline: "Thanks {firstName}, your enquiry is in.",
        body: "Our events team will check your date and call you at the time you picked to start planning.",
      },
      needs_review: {
        headline: "Thanks {firstName}, your enquiry is in.",
        body: "Our events team will look over your details and call you at the time you picked to talk through what's possible.",
      },
      not_suitable: {
        headline: "Thanks {firstName}.",
        body: "We've passed your details to our events team and they'll be in touch if we can help.",
      },
    },

    stepCopy: {
      event: {
        title: "What are you planning?",
        // Shown before the first tap, where it encourages people to start.
        subtitle: "Six quick questions, about a minute. No obligation to book.",
      },
      guests: {
        title: "How many guests?",
        subtitle: "A rough number is fine. Our spaces hold 50, 80 or 150.",
      },
      date: {
        title: "When is it?",
        subtitle: "Choose your date if you have one, or pick a month.",
      },
      budget: {
        title: "What's your budget for food and drink?",
        // The per-head figures come from the space prices below (£30 / £40 / £55 a head).
        subtitle:
          "Minimum spends work out at £30 – £55 a head. There's no hire fee, just what your group eats and drinks on the night, VAT and service included.",
      },
      callback: {
        title: "When's best for a quick call?",
        subtitle: "Our events manager will call to check your date and talk through menus, drinks and entertainment.",
      },
      contact: {
        title: "Who should we call?",
        subtitle: "Last step. We'll check availability and call you at the time you picked.",
      },
    },
  },

  tracking: {
    // ClickBright is creating a new pixel for private hire (sales call, 30 Nov).
    // Add the GTM container or pixel id here once it exists. If the pixel loads
    // through GTM, leave metaPixelId out and set META_PIXEL_ID for CAPI instead.
    conversionOutcomes: ["qualified", "needs_review"],
    capiSendHashedContact: true,
  },

  landing: {
    about: {
      title: "A 1650s pirate ship, hidden in the West End",
      body: "Rhum Tavern is built as the hull of The Inferno, a ship from the golden age of piracy: candlelit timber, curtained booths, a wall of rum barrels and an open grill. Hire a private room behind a hidden bookcase, or take over the whole ship.",
      image: PHOTO.barrelBeams,
      features: [
        {
          icon: "glass",
          title: "Your own bar and cloakroom",
          text: "The private back space has its own bar, sound system and cloakroom.",
        },
        {
          icon: "music",
          title: "DJ decks, screen and mic",
          text: "Bring your own DJ or book ours. Use the screen and microphone for speeches, presentations or karaoke.",
        },
        {
          icon: "sparkle",
          title: "Cocktails named for your night",
          text: "We'll rename the menu for your event, like his-and-hers cocktails for a wedding.",
        },
        {
          icon: "users",
          title: "One events manager, start to finish",
          text: "From your first call to pre-orders, menus and the little requests that make the night.",
        },
      ],
    },

    spaces: {
      title: "Choose your space",
      intro: "Three private spaces for the evening, plus the whole venue by day. Prices are minimum spends: no hire fee, just what your group eats and drinks.",
      items: [
        {
          name: "Captain's Quarters",
          capacity: "Up to 50 guests",
          description: "An intimate private room for birthdays, dinners and smaller team nights.",
          image: PHOTO.windowBooths,
          prices: [
            { when: "Sun – Wed", price: "£1,500", per: "or £30 a head" },
            { when: "Thu – Sat", price: "£2,000", per: "or £40 a head" },
          ],
        },
        {
          name: "Back Ship",
          capacity: "Up to 80 guests",
          description: "The back of the ship for bigger parties, with room to dance and space for a DJ.",
          image: PHOTO.windowRoom,
          prices: [
            { when: "Sun – Wed", price: "£2,000", per: "or £30 a head" },
            { when: "Thu – Sat", price: "£3,000", per: "or £40 a head" },
          ],
        },
        {
          name: "Full Venue",
          capacity: "Up to 150 guests",
          description: "Exclusive use of the whole ship, from the main deck to the Captain's Quarters.",
          image: PHOTO.mainDeck,
          prices: [
            { when: "Sun – Wed", price: "£4,000", per: "or £30 a head" },
            { when: "Thursday", price: "£6,000", per: "or £40 a head" },
            { when: "Fri – Sat", price: "£8,000", per: "or £55 a head" },
          ],
        },
        {
          name: "Daytime Hire",
          capacity: "Up to 150 guests",
          description: "The whole venue by day for brunches, meetings, lunches, filming and kids' parties.",
          image: PHOTO.daylight,
          pricesLabel: "Hire",
          prices: [{ when: "Mon – Sat", price: "£250", per: "an hour, 3 hours minimum" }],
        },
      ],
      note: "Minimum spends include VAT (20%) and service (12.5%) and can go on food and drink during your event. If the bill comes in under the minimum, the difference is charged as a hire fee. Entertainment is charged on top.",
    },

    packages: {
      tone: "paper",
      title: "Food and drink packages",
      intro: "Pre-order a package for your group, or build your own with our events manager. Prices are per guest.",
      groups: [
        {
          id: "party",
          label: "Party packages",
          intro: "Grill dishes to choose from: sourdough, new potatoes, padron peppers, grilled broccoli and corn ribs (all vegetarian), chicken, salt beef and baby back ribs.",
          items: [
            {
              name: "Standard",
              price: "£40",
              unit: "per guest",
              lines: [
                "Welcome glass of wine or beer",
                "2 cocktails each: Rhum Tavern Mojito, Tepache Rum Punch, Parlay or Inferno",
                "1 dish from the grill",
              ],
            },
            {
              name: "Premium",
              price: "£60",
              unit: "per guest",
              lines: [
                "Welcome prosecco and a shot of grog",
                "2 cocktails each: Rhum Tavern Mojito, Drunken Sailor, Daiquiri of the Week or Inferno",
                "2 dishes from the grill",
              ],
            },
            {
              name: "Luxury",
              price: "£100",
              unit: "per guest",
              lines: [
                "Welcome glass of Henri Giraud Aÿ Grand Cru champagne",
                "3 cocktails each: Rhum Tavern Mojito, Drunken Sailor, Chester Copperpot or Dead Men Tell No Tales",
                "A 1kg tomahawk or a whole lobster, or 3 dishes from the grill",
              ],
            },
          ],
        },
        {
          id: "drinks",
          label: "Unlimited drinks",
          intro: "Four hours of unlimited drinks for your group.",
          items: [
            {
              name: "Standard",
              price: "£10",
              unit: "per guest",
              lines: ["Unlimited tea, coffee and water", "Add unlimited soft drinks for £5"],
            },
            {
              name: "Premium",
              price: "£60",
              unit: "per guest",
              lines: ["Sparkling wine reception", "Unlimited soft drinks, beer, selected wine, spirits and mixers"],
            },
            {
              name: "Luxury",
              price: "£90",
              unit: "per guest",
              lines: [
                "Sparkling wine reception",
                "3 signature cocktails: Mojito, Daiquiri and Paloma",
                "Unlimited soft drinks, beer, selected wine, spirits and mixers",
              ],
            },
          ],
        },
        {
          id: "dining",
          label: "Dinner and lunch",
          intro: "Sharing-style dining from the grill, for sit-down dinners and team lunches.",
          items: [
            {
              name: "Sit-down dinner",
              price: "£50",
              unit: "per guest",
              lines: [
                "Sharing starters: sourdough, corn ribs, padron peppers, rum and thyme olives",
                "2 mains: chicken, salt beef or baby back ribs, or a 1.1kg tomahawk for two",
                "Sharing sides, then rum baba and exotic fruits",
              ],
            },
            {
              name: "Sit-down dinner",
              price: "£75",
              unit: "per guest",
              lines: [
                "Sharing starters, sides and dessert",
                "2 mains, or pre-order a tomahawk for two or grilled king prawns",
                "Add lobster (£7.50) or Alaskan king crab claws (£75)",
              ],
            },
            {
              name: "Full lunch",
              price: "£35",
              unit: "per guest",
              lines: ["Sharing starters", "2 mains from the grill", "Sharing sides, rum baba and exotic fruits"],
            },
            {
              name: "Light lunch",
              price: "£20",
              unit: "per guest",
              lines: ["Sharing starters", "1 main from the grill", "Sharing sides"],
            },
          ],
        },
        {
          id: "daytime",
          label: "Daytime and kids",
          intro: "For daytime hire. Add unlimited soft drinks (£5), unlimited tea, coffee and water (£10), or cold-pressed juice or smoothies (£7.50) per guest.",
          items: [
            {
              name: "Continental breakfast",
              price: "£12",
              unit: "per guest",
              lines: ["Sourdough toast and croissants", "Cold cuts and cheeses", "Preserves and butter"],
            },
            {
              name: "Healthy breakfast",
              price: "£20",
              unit: "per guest",
              lines: ["Exotic fruit platter to share", "Mango chia pots and berry overnight oats", "Avocado or poached eggs on sourdough"],
            },
            {
              name: "Sharing platters",
              price: "£25",
              unit: "per guest",
              lines: ["Crudités, grilled vegetables, houmous and tzatziki", "Local cheeses and charcuterie", "Finger sandwiches"],
            },
            {
              name: "Kids' party",
              price: "£20",
              unit: "per child",
              lines: [
                "Finger sandwiches",
                "Grilled chicken, corn ribs and potatoes",
                "Unlimited soft drinks, plus a mocktail in a tankard",
              ],
            },
          ],
        },
      ],
      note: "Packages count towards your minimum spend. Tell us about allergies and dietary needs when we call.",
    },

    extras: {
      title: "Entertainment and extras",
      intro: "Book a band, our resident DJ, or performers who suit a pirate ship.",
      note: "Charged on top of your minimum spend. Performers do 2 to 3 sets.",
      groups: [
        {
          title: "Performers",
          // Six acts share one price, so they share one row.
          rows: [
            {
              name: "Any one performer",
              detail: "Fire breather, burlesque dancer, contortionist, pirate re-enactor, bubble performer or magician, for 2 hours",
              price: "£350",
            },
            { name: "Snake charmer", detail: "2 hours", price: "£400" },
          ],
        },
        {
          title: "Music",
          rows: [
            { name: "Resident DJ", detail: "4 hours", price: "£300" },
            { name: "Resident band", detail: "2-piece, 3 hours", price: "£450" },
            { name: "Pirate band", detail: "4-piece, 3 hours", price: "£600" },
            { name: "Bongo player", detail: "2 hours", price: "£350" },
          ],
        },
        {
          title: "Late nights and more",
          rows: [
            { name: "Late licence", detail: "1am – 4am, minimum spend per hour", price: "£300" },
            { name: "Security", detail: "Per hour", price: "£22" },
            { name: "Flowers and cakes", detail: "Priced on request", price: "Ask us" },
          ],
        },
      ],
    },

    // The first photo fills the big slot, so it must be a full-size one; the
    // 640px Instagram photos go in the small tiles.
    gallery: {
      title: "Nights aboard The Inferno",
      images: [PHOTO.curtainedBar, PHOTO.firePerformer, PHOTO.flames, PHOTO.creators],
    },

    howItWorks: {
      title: "From enquiry to your night",
      steps: [
        {
          title: "Answer six quick questions",
          text: "About a minute. Your answers show us which space and package fit.",
        },
        {
          title: "We call you when it suits",
          text: "At the day and time you picked, to check your date and talk through menus, drinks and entertainment.",
        },
        {
          title: "Confirm your booking",
          text: "Come for a viewing first if you like. Your events manager then sorts menus, pre-orders and the details.",
        },
      ],
    },

    faqs: {
      title: "Before you book",
      items: [
        {
          question: "What does minimum spend mean?",
          answer: "There's no fee to hire the space. Instead, your group spends an agreed amount on food and drink during the event. If the bill comes in under it, the difference is charged as a hire fee. Minimum spends include VAT and service.",
        },
        {
          question: "How many people can you host?",
          answer: "Up to 50 in the Captain's Quarters, 80 in the Back Ship and 150 with the whole venue, by evening or by day.",
        },
        {
          question: "Can we bring our own DJ?",
          answer: "Yes. DJ decks are there for your own DJ, or book our resident DJ for four hours (£300). There's also a screen and microphone for speeches, presentations and karaoke.",
        },
        {
          question: "Can we have our own cocktail menu?",
          answer: "Yes. We can rename cocktails for your event, from his-and-hers drinks at a wedding to a company-branded menu.",
        },
        {
          question: "How late can we stay?",
          answer: "Ask about our late licence: we can stay open from 1am to 4am, with a £300 minimum spend for each extra hour.",
        },
        {
          question: "Do you cater for dietary needs?",
          answer: "Every grill package includes vegetarian dishes. Tell us about allergies and dietary needs when we call and we'll plan around them.",
        },
        {
          question: "Do you host kids' parties?",
          answer: "Yes, as daytime events. Our kids' party package is £20 a child, with food from the grill and mocktails served in tankards.",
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
