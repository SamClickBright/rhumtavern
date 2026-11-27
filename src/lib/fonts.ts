import {
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Inter,
  Manrope,
  Playfair_Display,
} from "next/font/google";
import type { BodyFont, DisplayFont } from "@/config/types";

/*
 * Font options a client config can pick from. Every option writes the same CSS
 * variable, and only the chosen pair's class is applied to <html>, so only the
 * chosen files are downloaded. The default pair is preloaded; if a client uses
 * a different pair, flip `preload` on theirs for the best LCP.
 */

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--ff-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--ff-display",
  display: "swap",
  preload: false,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--ff-display",
  display: "swap",
  preload: false,
});

const manrope = Manrope({ subsets: ["latin"], variable: "--ff-body", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--ff-body", display: "swap", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--ff-body", display: "swap", preload: false });

const display: Record<DisplayFont, { variable: string }> = { cormorant, playfair, fraunces };
const body: Record<BodyFont, { variable: string }> = { manrope, inter, "dm-sans": dmSans };

export function fontClasses(fonts: { display: DisplayFont; body: BodyFont }) {
  return `${display[fonts.display].variable} ${body[fonts.body].variable}`;
}
