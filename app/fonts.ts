import { Instrument_Sans } from "next/font/google";

export const instrumentSans = Instrument_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  fallback: ["sans-serif"],
});
