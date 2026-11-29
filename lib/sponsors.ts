// Single source of truth for sponsors — used by both the home-page carousel
// and the sponsors-page grid so they never drift apart.
// `url` links the logo tile to the sponsor's site (null = no known link yet).
export type Sponsor = {
  name: string;
  logo: string;
  url: string | null;
  /** "pole" = our largest backers, shown first and larger. */
  rank: "pole" | "grid";
};

export const sponsors: Sponsor[] = [
  { name: "Citrix", logo: "/sponsors/citrix-v2.png", url: "https://www.citrix.com", rank: "grid" },
  { name: "Salesforce", logo: "/sponsors/salesforce-v2.png", url: "https://www.salesforce.com", rank: "grid" },
  { name: "Eclat Prime", logo: "/sponsors/eclat-prime-v2.png", url: "https://eclatprime.com", rank: "pole" },
  { name: "RISE Foundation", logo: "/sponsors/rise-foundation.png", url: "https://www.risefnd.org", rank: "pole" },
  { name: "Visa", logo: "/sponsors/visa-v2.png", url: "https://www.visa.com", rank: "grid" },
  { name: "Altair", logo: "/sponsors/altair-v2.png", url: "https://www.altair.com", rank: "grid" },
  { name: "Costco", logo: "/sponsors/costco-v2.png", url: "https://www.costco.com", rank: "grid" },
  { name: "PG&E", logo: "/sponsors/pge.png", url: "https://www.pge.com", rank: "grid" },
  { name: "Quantum Robotics", logo: "/sponsors/quantum-robotics.png", url: "https://quantum-robotics.ai", rank: "pole" },
  { name: "NVIDIA", logo: "/sponsors/nvidia-v2.png", url: "https://www.nvidia.com", rank: "grid" },
  { name: "Prusa Research", logo: "/sponsors/prusa-research-v2.png", url: "https://www.prusa3d.com", rank: "grid" },
  { name: "Automation Anywhere", logo: "/sponsors/automation-anywhere-v2.png", url: "https://www.automationanywhere.com", rank: "grid" },
  { name: "GoBilda", logo: "/sponsors/gobilda-v2.png", url: "https://www.gobilda.com", rank: "grid" },
  { name: "Walmart Labs", logo: "/sponsors/walmart-labs-v2.png", url: "https://www.walmart.com", rank: "grid" },
  { name: "KLA", logo: "/sponsors/kla-v2.png", url: "https://www.kla.com", rank: "grid" },
  { name: "Polymaker", logo: "/sponsors/polymaker-v2.png", url: "https://www.polymaker.com", rank: "grid" },
  { name: "Fabworks", logo: "/sponsors/fabworks-v2.png", url: "https://www.fabworks.com/", rank: "grid" },
];
