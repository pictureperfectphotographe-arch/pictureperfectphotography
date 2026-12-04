import localFont from "next/font/local";
import {
  Italiana,
  Montserrat,
  Libre_Caslon_Display,
  DM_Sans,
} from "next/font/google";

export const stalemate = localFont({
  src: "./fonts/Stalemate-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  fallback: ["cursive"],
});

export const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const montserrat = Montserrat({
  weight: ["300", "400"],
  subsets: ["latin"],
  display: "swap",
});

export const libreCaslonDisplay = Libre_Caslon_Display({
  weight: "400",
  style: "normal",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-libre-caslon",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});
