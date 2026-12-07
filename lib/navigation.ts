type LinkItem = { name: string; href: string };
type Section = LinkItem & { links?: LinkItem[] };

export const navigation: Section[] = [
  { name: "Home", href: "/" },
  {
    name: "Team",
    href: "/about",
    links: [
      { name: "Meet the Team", href: "/about" },
      { name: "Mechanical", href: "/about#mechanical" },
      { name: "Software", href: "/about#software" },
      { name: "Mentors & Coaches", href: "/about#mentors" },
      { name: "Awards", href: "/awards" },
      { name: "Newsletters", href: "/newsletters" },
      { name: "Join the Team", href: "/contact?reason=join" },
    ],
  },
  { name: "Impact", href: "/outreach" },
  {
    name: "Robots",
    href: "/robot",
    links: [
      { name: "All robots", href: "/robot" },
      { name: "BIOBUZZ · Lunala", href: "/robot/lunala" },
      { name: "DECODE", href: "/robot/decode" },
      { name: "INTO THE DEEP", href: "/robot/into-the-deep" },
      { name: "CENTERSTAGE", href: "/robot/centerstage" },
      { name: "POWER PLAY", href: "/robot/power-play" },
    ],
  },
  {
    name: "Resources",
    href: "/resources",
    links: [
      { name: "Overview", href: "/resources" },
      { name: "Programming", href: "/resources#programming" },
      { name: "Design & CAD", href: "/resources#design" },
      { name: "Learning & Tutorials", href: "/resources#learning" },
      { name: "Notebook & Strategy", href: "/resources#notebook" },
      { name: "Community", href: "/resources#community" },
    ],
  },
  {
    name: "Services",
    href: "/services",
    links: [
      { name: "Fabrication", href: "/services" },
      { name: "Request a Cut", href: "/services#request" },
    ],
  },
  {
    name: "Sponsors",
    href: "/sponsors",
    links: [
      { name: "Our Sponsors", href: "/sponsors" },
      { name: "Become a Sponsor", href: "/sponsors#support" },
    ],
  },
  { name: "Contact", href: "/contact" },
];
