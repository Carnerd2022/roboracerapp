// Single source of truth for sponsors and sponsorship tiers — used by the
// home-page carousel, the sponsors-page grid and the tier picker so they can
// never drift apart.

export type TierId = "pole" | "front-row" | "grid" | "pit-crew";

export type Tier = {
  id: TierId;
  name: string;
  /** Entry point for the tier. */
  amount: string;
  blurb: string;
  /**
   * PLACEHOLDER PERKS. These commit the team to things — confirm what can
   * actually be delivered before this page goes to a company.
   */
  perks: string[];
  /** "This could be you" slots drawn after the real logos. */
  openSlots?: number;
};

/** Highest first. */
export const tiers: Tier[] = [
  {
    id: "pole",
    name: "Pole Position",
    amount: "$2,000+",
    blurb: "Front of the grid. Your mark goes everywhere we do.",
    perks: [
      "Largest logo on the robot and pit banner",
      "Named in every match stream and award submission",
      "Top billing here and on our socials",
      "A visit from the team and a demo at your site",
    ],
  },
  {
    id: "front-row",
    name: "Front Row",
    amount: "$1,000+",
    blurb: "Backing a full season of build and competition.",
    perks: [
      "Logo on the robot and pit banner",
      "Named in our engineering notebook",
      "Featured on this page",
      "Season wrap-up report",
    ],
    openSlots: 3,
  },
  {
    id: "grid",
    name: "Starting Grid",
    amount: "$500+",
    blurb: "Covers a subsystem, or a weekend of competition.",
    perks: [
      "Logo on the pit banner",
      "Listed on this page",
      "Season wrap-up report",
    ],
    openSlots: 2,
  },
  {
    id: "pit-crew",
    name: "Pit Crew",
    amount: "$50+",
    blurb: "Parts, filament, entry fees. Every bit runs the shop.",
    perks: ["Listed on this page", "Thanked on our socials"],
  },
];

export type Sponsor = {
  name: string;
  logo: string;
  url: string | null;
  tier: TierId;
};

export const sponsors: Sponsor[] = [
  // $2,000+
  { name: "Eclat Prime", logo: "/sponsors/eclat-prime-v2.png", url: "https://eclatprime.com", tier: "pole" },
  { name: "RISE Foundation", logo: "/sponsors/rise-foundation.png", url: "https://www.risefnd.org", tier: "pole" },
  { name: "Quantum Robotics", logo: "/sponsors/quantum-robotics.png", url: "https://quantum-robotics.ai", tier: "pole" },

  // $500+
  { name: "Molex", logo: "/sponsors/molex-v2.png", url: "https://www.molex.com", tier: "grid" },

  // $50+
  { name: "Citrix", logo: "/sponsors/citrix-v2.png", url: "https://www.citrix.com", tier: "pit-crew" },
  { name: "Salesforce", logo: "/sponsors/salesforce-v2.png", url: "https://www.salesforce.com", tier: "pit-crew" },
  { name: "Visa", logo: "/sponsors/visa-v2.png", url: "https://www.visa.com", tier: "pit-crew" },
  { name: "Altair", logo: "/sponsors/altair-v2.png", url: "https://www.altair.com", tier: "pit-crew" },
  { name: "Costco", logo: "/sponsors/costco-v2.png", url: "https://www.costco.com", tier: "pit-crew" },
  { name: "PG&E", logo: "/sponsors/pge.png", url: "https://www.pge.com", tier: "pit-crew" },
  { name: "NVIDIA", logo: "/sponsors/nvidia-v2.png", url: "https://www.nvidia.com", tier: "pit-crew" },
  { name: "Prusa Research", logo: "/sponsors/prusa-research-v2.png", url: "https://www.prusa3d.com", tier: "pit-crew" },
  { name: "Automation Anywhere", logo: "/sponsors/automation-anywhere-v2.png", url: "https://www.automationanywhere.com", tier: "pit-crew" },
  { name: "GoBilda", logo: "/sponsors/gobilda-v2.png", url: "https://www.gobilda.com", tier: "pit-crew" },
  { name: "Walmart Labs", logo: "/sponsors/walmart-labs-v2.png", url: "https://www.walmart.com", tier: "pit-crew" },
  { name: "KLA", logo: "/sponsors/kla-v2.png", url: "https://www.kla.com", tier: "pit-crew" },
  { name: "Polymaker", logo: "/sponsors/polymaker-v2.png", url: "https://www.polymaker.com", tier: "pit-crew" },
  { name: "Fabworks", logo: "/sponsors/fabworks-v2.png", url: "https://www.fabworks.com/", tier: "pit-crew" },
];

export const sponsorsInTier = (tier: TierId) =>
  sponsors.filter((s) => s.tier === tier);
