
import {
  Space_Grotesk,
  DM_Sans,
  Playfair_Display,
} from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ThemeProvider from "@/components/ThemeProvider";
import Loader from "@/components/Loader";

// ===============================
// FONT CONFIGURATION
// ===============================

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-accent",
  display: "swap",
});

// ===============================
// SEO METADATA
// ===============================

export const metadata = {
  title: "Ankita Mokariya | Creative Portfolio",
  description:
    "Ankita Mokariya — Graphic Designer, AI Generalist and Video Editor based in Ahmedabad.",
};

// ===============================
// ROOT LAYOUT
// ===============================

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable}
        ${dmSans.variable}
        ${playfair.variable}`}
    >
  <body
  className="
    bg-[#F0EEE9] text-[#242424]
    dark:bg-black dark:text-white

    transition-colors duration-300 ease-in-out
    motion-reduce:transition-none

    antialiased
    font-[family-name:var(--font-body)]

    [@media(hover:hover)_and_(pointer:fine)]:[&_*]:cursor-none!
    motion-reduce:[&_*]:cursor-auto!
  "
>
        <ThemeProvider>
          <Loader />

          {/* CUSTOM ANIMATED CURSOR */}
          <CustomCursor />

          {/* GLOBAL NAVIGATION */}
          <Navbar />

          {/* SMOOTH SCROLLING */}
          <SmoothScroll>
            {children}
          </SmoothScroll>

        </ThemeProvider>
      </body>
    </html>
  );
}
