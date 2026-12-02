import localFont from "next/font/local";

export const overpass = localFont({
  variable: "--font-overpass",
  display: "swap",
  src: [
    {
      path: "../assets/fonts/overpass-latin-ext.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../assets/fonts/overpass-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
});

export const overpassMono = localFont({
  variable: "--font-overpass-mono",
  display: "swap",
  src: [
    {
      path: "../assets/fonts/overpass-mono-latin-ext.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../assets/fonts/overpass-mono-latin.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
});
