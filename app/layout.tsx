import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SvgSprite } from "@/components/ui/Icons";
import { Providers } from "@/components/layout/Providers";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  title: {
    default: "Hand to Hand Ceylon — Your Kindness Is Their Opportunity",
    template: "%s — Hand to Hand Ceylon",
  },
  description:
    "Hand to Hand Ceylon is a Sri Lankan non-profit helping children, families and villages through education, food, healthcare and relief.",
  icons: { icon: "/logo.jpeg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body>
        <SvgSprite />
        <Providers>
          <Nav />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
