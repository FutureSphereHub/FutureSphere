import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ToastProvider } from "@/components/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://futuresphere.vercel.app"),
  title: {
    default: "FutureSphere — Business & Innovation Hub",
    template: "%s · FutureSphere",
  },
  description:
    "FutureSphere Business & Innovation Hub helps individuals, startups, and MSMEs gain the skills, tools, and community they need to thrive in today's digital economy.",
  keywords: [
    "FutureSphere",
    "Business Hub",
    "Innovation Hub",
    "Port Harcourt",
    "Coworking Space",
    "Startup Incubation",
    "MSME Digitalisation",
    "Digital Skills",
  ],
  openGraph: {
    title: "FutureSphere — Business & Innovation Hub",
    description:
      "Build skills, go digital, and scale your business in Nigeria's most vibrant innovation hub.",
    type: "website",
    locale: "en_NG",
    siteName: "FutureSphere",
  },
  twitter: {
    card: "summary_large_image",
    title: "FutureSphere — Business & Innovation Hub",
    description:
      "Build skills, go digital, and scale your business in Nigeria.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-surface)] text-[var(--color-ink-900)]">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 min-h-screen">{children}</main>
          <Contact />
          <Footer />
          <ToastProvider />
        </SmoothScroll>
      </body>
    </html>
  );
}
