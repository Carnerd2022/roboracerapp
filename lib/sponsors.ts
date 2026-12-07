export type TierId = "pole" | "front-row" | "grid" | "pit-crew";

export const tiers = [
  { id: "pole", name: "Pole Position", amount: "$2,000+" },
  { id: "front-row", name: "Front Row", amount: "$1,000+" },
  { id: "grid", name: "Starting Grid", amount: "$500+" },
  { id: "pit-crew", name: "Pit Crew", amount: "$50+" },
];

export type Sponsor = {
  name: string;
  logo: string;
  url: string;
  tier: TierId;
};

export const sponsors: Sponsor[] = [
  // $2,000+
  {
    name: "Eclat Prime",
    logo: "/sponsors/eclat-prime-v2.png",
    url: "https://eclatprime.com",
    tier: "pole",
  },
  {
    name: "RISE Foundation",
    logo: "/sponsors/rise-foundation.png",
    url: "https://www.risefnd.org",
    tier: "pole",
  },
  {
    name: "Quantum Robotics",
    logo: "/sponsors/quantum-robotics.png",
    url: "https://quantum-robotics.ai",
    tier: "pole",
  },

  // $500+
  { name: "Molex", logo: "/sponsors/molex-v2.png", url: "https://www.molex.com", tier: "grid" },

  // $50+
  { name: "Citrix", logo: "/sponsors/citrix-v2.png", url: "https://www.citrix.com", tier: "pit-crew" },
  {
    name: "Salesforce",
    logo: "/sponsors/salesforce-v2.png",
    url: "https://www.salesforce.com",
    tier: "pit-crew",
  },
  { name: "Visa", logo: "/sponsors/visa-v2.png", url: "https://www.visa.com", tier: "pit-crew" },
  { name: "Altair", logo: "/sponsors/altair-v2.png", url: "https://www.altair.com", tier: "pit-crew" },
  { name: "Costco", logo: "/sponsors/costco-v2.png", url: "https://www.costco.com", tier: "pit-crew" },
  { name: "PG&E", logo: "/sponsors/pge.png", url: "https://www.pge.com", tier: "pit-crew" },
  { name: "NVIDIA", logo: "/sponsors/nvidia-v2.png", url: "https://www.nvidia.com", tier: "pit-crew" },
  {
    name: "Prusa Research",
    logo: "/sponsors/prusa-research-v2.png",
    url: "https://www.prusa3d.com",
    tier: "pit-crew",
  },
  {
    name: "Automation Anywhere",
    logo: "/sponsors/automation-anywhere-v2.png",
    url: "https://www.automationanywhere.com",
    tier: "pit-crew",
  },
  {
    name: "GoBilda",
    logo: "/sponsors/gobilda-v2.png",
    url: "https://www.gobilda.com",
    tier: "pit-crew",
  },
  {
    name: "Walmart Labs",
    logo: "/sponsors/walmart-labs-v2.png",
    url: "https://www.walmart.com",
    tier: "pit-crew",
  },
  { name: "KLA", logo: "/sponsors/kla-v2.png", url: "https://www.kla.com", tier: "pit-crew" },
  {
    name: "Polymaker",
    logo: "/sponsors/polymaker-v2.png",
    url: "https://www.polymaker.com",
    tier: "pit-crew",
  },
  {
    name: "Fabworks",
    logo: "/sponsors/fabworks-v2.png",
    url: "https://www.fabworks.com/",
    tier: "pit-crew",
  },
];
