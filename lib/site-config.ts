export const siteConfig = {
  teamName: "RoboRacers",
  teamNumber: "16481",
  url: "https://roboracers.org",
  currentSeason: "2026–27",

  stats: {
    outreachHours: 1200,
    studentsMentored: 300,
  },

  social: {
    instagram: "https://www.instagram.com/roboracers.16481/",
    youtube: "https://www.youtube.com/@roboracers3071",
    email: "roboracers@risefnd.org",
  },

  nav: [
    { name: "About", href: "/about" },
    { name: "Robots", href: "/robot" },
    { name: "Outreach", href: "/outreach" },
    { name: "Awards", href: "/awards" },
    { name: "Newsletters", href: "/newsletters" },
    { name: "Sponsors", href: "/sponsors" },
    { name: "Resources", href: "/resources" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ],
} as const;
