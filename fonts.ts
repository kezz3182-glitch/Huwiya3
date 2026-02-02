// fonts.ts
import { IBM_Plex_Sans_Arabic, Poppins } from "next/font/google";

export const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300","400","500","700"],
  display: "swap",
});

export const englishFont = Poppins({
  subsets: ["latin"],
  weight: ["300","400","500","700"],
  display: "swap",
});
