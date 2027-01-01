import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { PostHogProvider } from "@/components/PostHogProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_PROFILE } from "@/data/portfolio";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_PROFILE.name} · Video, GPU & Full-Stack AI Engineer`,
    template: `%s · ${SITE_PROFILE.name}`,
  },
  description: SITE_PROFILE.headline,
  openGraph: {
    title: SITE_PROFILE.name,
    description: SITE_PROFILE.headline,
    url: "https://surendhar.vercel.app",
    siteName: SITE_PROFILE.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <PostHogProvider>
          <MotionProvider>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </MotionProvider>
        </PostHogProvider>
        <Analytics />
      </body>
    </html>
  );
}
