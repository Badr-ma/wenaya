import localFont from "next/font/local";

export const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

export const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

export const jetbrains = localFont({
  src: "./fonts/jetbrainsmono-latin.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});
