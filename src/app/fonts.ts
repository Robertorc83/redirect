import { Caprasimo, Outfit } from "next/font/google";

export const bodyFont = Outfit({ variable: "--font-body-face", subsets: ["latin"] });
export const displayFont = Caprasimo({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
});
