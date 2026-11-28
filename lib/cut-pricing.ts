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
//
//  These rates are PLACEHOLDERS pending the team settling on real numbers.
//  Material rates are rough retail stock cost per square inch.
// ─────────────────────────────────────────────────────────────────────────

/** Flat per-job charge covering machine time, electricity and consumables. */
export const LABOR_FEE_USD = 5;

export type MaterialId = "plywood" | "aluminum" | "acrylic";

export type ThicknessOption = {
  /** Shown in the dropdown, and used as the stored value. */
  label: string;
  /** Stock cost per square inch, charged only when we supply the material. */
  usdPerSqIn: number;
};

export type Material = {
  id: MaterialId;
  name: string;
  blurb: string;
  thicknesses: ThicknessOption[];
};

export const MATERIALS: Material[] = [
  {
    id: "plywood",
    name: "Plywood / MDF",
    blurb: "Jigs, mockups, field elements and practice parts.",
    thicknesses: [
      { label: '1/8"', usdPerSqIn: 0.012 },
      { label: '1/4"', usdPerSqIn: 0.02 },
      { label: '1/2"', usdPerSqIn: 0.035 },
    ],
  },
  {
    id: "aluminum",
    name: "Aluminum",
    blurb: "6061 sheet for structural plates, brackets and mounts.",
    thicknesses: [
      { label: '1/16"', usdPerSqIn: 0.1 },
      { label: '1/8"', usdPerSqIn: 0.17 },
      { label: '1/4"', usdPerSqIn: 0.3 },
    ],
  },
  {
    id: "acrylic",
    name: "Acrylic / Polycarbonate",
    blurb: "Guards, windows, intake plates and light-duty panels.",
    thicknesses: [
      { label: '1/8"', usdPerSqIn: 0.055 },
      { label: '1/4"', usdPerSqIn: 0.095 },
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
  /** True when the requester brings their own stock, so we charge labor only. */
  requesterSuppliesMaterial: boolean;
};

export type Quote = {
  areaSqIn: number;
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
  const laborUsd = LABOR_FEE_USD;
  const materialUsd = input.requesterSuppliesMaterial
    ? 0
    : round2(areaSqIn * thickness.usdPerSqIn);

  return {
    areaSqIn,
    laborUsd,
    materialUsd,
    totalUsd: round2(laborUsd + materialUsd),
  };
}

export function formatUsd(n: number): string {
  return `$${n.toFixed(2)}`;
}
