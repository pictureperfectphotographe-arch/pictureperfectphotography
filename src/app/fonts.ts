import localFont from "next/font/local";
import { Italiana, Montserrat } from "next/font/google";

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
