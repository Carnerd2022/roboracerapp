/**
 * Pricing and estimate math for the fabrication (cut request) service.
 *
 * Imported by BOTH the request form (for the live estimate) and the API route
 * (for the figure that actually gets posted to Discord), so the number a team
 * sees on the site and the number we see in Discord can never drift apart.
 * Never trust the price the browser sends — the route recomputes it from here.
 */

// ─────────────────────────────────────────────────────────────────────────
//  PRICING CONFIG — this is the block to edit. Everything below it is math.
// ─────────────────────────────────────────────────────────────────────────

export type MaterialId = "aluminum" | "plywood";

export type ThicknessOption = {
  label: string;
  /** In inches — used to work out weight for metal. */
  inches: number;
};

/** How the stock is charged for when we supply it. */
export type MaterialPricing =
  | { kind: "weight"; usdPerLb: number; densityLbPerIn3: number }
  | { kind: "area"; usdPerSqIn: number };

export type Material = {
  id: MaterialId;
  name: string;
  blurb: string;
  /** Flat labour + electricity for a job in this material. */
  laborUsd: number;
  pricing: MaterialPricing;
  thicknesses: ThicknessOption[];
};

export const MATERIALS: Material[] = [
  {
    id: "aluminum",
    name: "Aluminium",
    blurb: "6061 sheet for structural plates, brackets and mounts.",
    laborUsd: 40,
    // 6061 runs ~0.0975 lb/in³, so weight comes straight off the part size.
    pricing: { kind: "weight", usdPerLb: 6.0, densityLbPerIn3: 0.0975 },
    thicknesses: [{ label: "3 mm", inches: 0.1181 }],
  },
  {
    id: "plywood",
    name: "Plywood / MDF",
    blurb: "Jigs, mockups, field elements and practice parts.",
    laborUsd: 20,
    // PLACEHOLDER RATE — the team gave labour for wood but not a stock price.
    // Confirm this before quoting anyone; everything else here is real.
    pricing: { kind: "area", usdPerSqIn: 0.02 },
    thicknesses: [
      { label: '1/8"', inches: 0.125 },
      { label: '1/4"', inches: 0.25 },
      { label: '1/2"', inches: 0.5 },
    ],
  },
];

/** Longest part we can take, in inches — set by the machine bed. */
export const MAX_PART_IN = 48;

/** Most parts we'll quote in a single request. */
export const MAX_QUANTITY = 50;

/**
 * Upload ceiling. Vercel caps serverless request bodies at ~4.5 MB, so
 * anything at or above this has to arrive as a Drive link instead.
 */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export const ACCEPTED_FILE_EXTENSIONS = [
  ".dxf",
  ".svg",
  ".step",
  ".stp",
  ".iges",
  ".igs",
  ".stl",
  ".f3d",
  ".sldprt",
  ".pdf",
  ".zip",
];

// ─────────────────────────────────────────────────────────────────────────
//  Math
// ─────────────────────────────────────────────────────────────────────────

export type QuoteInput = {
  materialId: string;
  thicknessLabel: string;
  widthIn: number;
  heightIn: number;
  quantity: number;
  /** True when the requester brings their own stock, so we charge labour only. */
  requesterSuppliesMaterial: boolean;
};

export type Quote = {
  areaSqIn: number;
  /** Only meaningful for materials priced by weight. */
  weightLb: number | null;
  laborUsd: number;
  materialUsd: number;
  totalUsd: number;
};

export function findMaterial(id: string): Material | undefined {
  return MATERIALS.find((m) => m.id === id);
}

export function findThickness(
  material: Material,
  label: string
): ThicknessOption | undefined {
  return material.thicknesses.find((t) => t.label === label);
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Returns null when the input is incomplete or out of range, so callers can
 * treat "no quote yet" and "invalid request" the same way.
 */
export function estimateQuote(input: QuoteInput): Quote | null {
  const material = findMaterial(input.materialId);
  if (!material) return null;

  const thickness = findThickness(material, input.thicknessLabel);
  if (!thickness) return null;

  const { widthIn, heightIn, quantity } = input;
  const inRange = (n: number) => Number.isFinite(n) && n > 0 && n <= MAX_PART_IN;
  if (!inRange(widthIn) || !inRange(heightIn)) return null;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    return null;
  }

  const areaSqIn = round2(widthIn * heightIn * quantity);
  const laborUsd = material.laborUsd;

  let weightLb: number | null = null;
  let materialUsd = 0;

  if (material.pricing.kind === "weight") {
    weightLb = round2(
      areaSqIn * thickness.inches * material.pricing.densityLbPerIn3
    );
    if (!input.requesterSuppliesMaterial) {
      materialUsd = round2(weightLb * material.pricing.usdPerLb);
    }
  } else if (!input.requesterSuppliesMaterial) {
    materialUsd = round2(areaSqIn * material.pricing.usdPerSqIn);
  }

  return {
    areaSqIn,
    weightLb,
    laborUsd,
    materialUsd,
    totalUsd: round2(laborUsd + materialUsd),
  };
}

export function formatUsd(n: number): string {
  return `$${n.toFixed(2)}`;
}

/** Cheapest labour on offer, for marketing copy. */
export const MIN_LABOR_USD = Math.min(...MATERIALS.map((m) => m.laborUsd));
