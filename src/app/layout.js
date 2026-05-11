import { DM_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "Partson Yang — Portfolio",
    template: "%s — Partson Yang",
  },
  description:
    "Thoughtful digital experiences and practical tools by Partson Yang — CS student exploring software, systems, and product design.",
  openGraph: {
    title: "Partson Yang — Portfolio",
    description:
      "Thoughtful digital experiences and practical tools. Exploring software, systems, and product design.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-page text-fg antialiased transition-colors">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <div className="flex min-h-full flex-col">
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
