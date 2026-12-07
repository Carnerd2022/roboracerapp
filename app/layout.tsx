import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site-config";

const display = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "300 700",
  variable: "--display",
});
const jakarta = localFont({ src: "./fonts/jakarta.woff2", weight: "200 800" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "RoboRacers | FIRST Tech Challenge Team 16481",
    template: "%s | RoboRacers FTC 16481",
  },
  description:
    "We’re RoboRacers, FIRST Tech Challenge Team 16481 from Dublin, California. We build robots, mentor local teams and teach robotics workshops.",
  applicationName: "RoboRacers",
  keywords: [
    "RoboRacers",
    "Robo Racers",
    "RoboRacers 16481",
    "FTC Team 16481",
    "FTC 16481",
    "FIRST Tech Challenge",
    "FTC robotics",
    "Dublin CA robotics team",
    "Bay Area FTC",
    "STEM",
    "robotics team",
  ],
  authors: [{ name: "RoboRacers FTC Team 16481", url: siteConfig.url }],
  creator: "RoboRacers FTC Team 16481",

  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: "RoboRacers | FTC Team 16481",
    title: "RoboRacers | FIRST Tech Challenge Team 16481",
    description:
      "Meet FTC Team 16481 from Dublin, California. Explore our competition robots, workshops and fabrication services.",
    images: [
      {
        url: "/team/team-pic.png",
        width: 1952,
        height: 1458,
        alt: "RoboRacers FTC Team 16481",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RoboRacers | FIRST Tech Challenge Team 16481",
    description:
      "Meet FTC Team 16481 from Dublin, California. Explore our competition robots, workshops and fabrication services.",
    images: ["/team/team-pic.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// Structured data so Google understands who "RoboRacers" is (name, team number,
// location, and official social profiles), key for showing up on a name search.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: "RoboRacers",
  alternateName: ["Robo Racers", "FTC Team 16481", "RoboRacers 16481"],
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo/logo.png`,
  description: "FIRST Tech Challenge Team 16481 is a community robotics team from Dublin, California.",
  sport: "Robotics (FIRST Tech Challenge)",
  memberOf: {
    "@type": "Organization",
    name: "FIRST Tech Challenge",
    url: "https://www.firstinspires.org/robotics/ftc",
  },
  location: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dublin",
      addressRegion: "CA",
      addressCountry: "US",
    },
  },
  sameAs: [siteConfig.social.instagram, siteConfig.social.youtube],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.className} ${display.variable}`}>
      <head>
        {/* Escape cross-origin domain masking on mobile. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(window.top!==window.self){var s=false;try{s=window.top.location.hostname===window.location.hostname}catch(e){s=false}if(!s){var go=function(){try{window.top.location.replace(window.location.href)}catch(e){}};go();['pointerdown','touchstart','keydown'].forEach(function(t){window.addEventListener(t,go,{once:true,capture:true})})}}}catch(e){}",
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
