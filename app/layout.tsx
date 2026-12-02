import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RouteTransition } from "@/components/route-transition";
import { ScrollProgress } from "@/components/scroll-progress";
import { siteConfig } from "@/lib/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-src",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "RoboRacers — FIRST Tech Challenge Team 16481",
    template: "%s | RoboRacers FTC 16481",
  },
  description:
    "RoboRacers (Robo Racers) is FIRST Tech Challenge Team 16481, a community FTC robotics team from Dublin, California. We design, build, and program competition robots and run STEM outreach across the Bay Area.",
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
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: "RoboRacers — FTC Team 16481",
    title: "RoboRacers — FIRST Tech Challenge Team 16481",
    description:
      "Robo Racers, FTC Team 16481 from Dublin, CA — building competition robots and inspiring the next generation of engineers.",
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
    title: "RoboRacers — FIRST Tech Challenge Team 16481",
    description:
      "Robo Racers, FTC Team 16481 from Dublin, CA — building competition robots and inspiring the next generation of engineers.",
    images: ["/team/team-pic.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// Structured data so Google understands who "RoboRacers" is (name, team number,
// location, and official social profiles) — key for showing up on a name search.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsTeam",
  name: "RoboRacers",
  alternateName: ["Robo Racers", "FTC Team 16481", "RoboRacers 16481"],
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo/logo.png`,
  description:
    "FIRST Tech Challenge Team 16481 — a community robotics team from Dublin, California.",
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${chakraPetch.variable} dark`}
      // The pre-paint script below writes data-intro-seen here, which the
      // server HTML cannot know about. Without this React flags it as a
      // hydration mismatch on every page load.
      suppressHydrationWarning
    >
      <head>
        {/* Break out of someone else's frame, before anything is drawn.

            roboracers.org is currently GoDaddy "forwarding with masking",
            which serves a <frameset> wrapping this site. That document has no
            viewport meta, and a framed page cannot set one for the top-level
            document — so a phone falls back to the 980px desktop viewport,
            lays the whole site out at 980px inside a 375px screen, and clips
            it. Measured on a 375px viewport: top.innerWidth 980, frame height
            2122, the nav off-screen past x=940. Every page is affected, not
            just the opener.

            TEMPORARY. The real fix is to drop the forwarding record and point
            roboracers.org at Vercel with an A record, at which point the site
            is no longer framed and this is a no-op that costs one comparison.
            It removes itself from the problem rather than needing cleanup.

            Same-origin frames are left alone, so previews and local test
            harnesses that embed the site still work. Cross-origin reads of
            top.location throw, which is itself the signal to break out.
            replace() rather than assignment, so Back doesn't land them in the
            frameset again.

            The listeners are not belt-and-braces, they are the part that
            works. Measured against a real cross-origin frame: the attempt on
            load is REFUSED, because a cross-origin frame may only navigate
            the top window once it has user activation. The first tap, touch
            or keypress supplies that, and the escape happens then — capture
            phase, so it beats a tap that was meant for a link. So the first
            thing a visitor does gets them to the working site, but the very
            first paint is still the broken one. That is the ceiling on this
            workaround, and the reason it is not a substitute for the DNS
            change. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(window.top!==window.self){var s=false;try{s=window.top.location.hostname===window.location.hostname}catch(e){s=false}if(!s){var go=function(){try{window.top.location.replace(window.location.href)}catch(e){}};go();['pointerdown','touchstart','keydown'].forEach(function(t){window.addEventListener(t,go,{once:true,capture:true})})}}}catch(e){}",
          }}
        />
        {/* Runs before first paint. The intro curtain is server-rendered so
            there is no flash of the page behind it on a first visit; on every
            visit after that this flag hides it via CSS before anything is
            drawn, so there is no flash of the curtain either. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('rr-intro-seen')==='1')document.documentElement.dataset.introSeen='1'}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-screen bg-ink text-on-ink antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <RouteTransition />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollProgress />
      </body>
    </html>
  );
}