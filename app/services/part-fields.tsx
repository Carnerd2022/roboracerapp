import { MATERIALS, MAX_PART_IN, MAX_QUANTITY, findMaterial, type QuoteInput } from "@/lib/cut-pricing";

const plywood = findMaterial("plywood")!;
export const initialPart: QuoteInput = {
  materialId: plywood.id,
  thicknessLabel: plywood.thicknesses[0].label,
  widthIn: 6,
  heightIn: 4,
  quantity: 1,
  requesterSuppliesMaterial: true,
};

export function PartFields({
  part,
  onChange,
}: {
  part: QuoteInput;
  onChange: (part: QuoteInput) => void;
}) {
  const material = findMaterial(part.materialId)!;
  return (
    <>
      <h2 className="text-3xl">Your part</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          Material
          <select
            name="materialId"
            value={part.materialId}
            onChange={(e) => {
              const next = findMaterial(e.target.value)!;
              onChange({ ...part, materialId: next.id, thicknessLabel: next.thicknesses[0].label });
            }}
          >
            {MATERIALS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Thickness
          <select
            name="thickness"
            value={part.thicknessLabel}
            onChange={(e) => onChange({ ...part, thicknessLabel: e.target.value })}
          >
            {material.thicknesses.map((t) => (
              <option key={t.label}>{t.label}</option>
            ))}
          </select>
        </label>
      </div>
      <p>
        {material.blurb} Enter the largest width and height of one part, up to {MAX_PART_IN} inches per
        side.
      </p>
      <div className="grid grid-cols-3 gap-3">
        {(["widthIn", "heightIn", "quantity"] as const).map((name, i) => (
          <label key={name}>
            {["Width (in)", "Height (in)", "Quantity"][i]}
            <input
              type="number"
              name={name}
              min={i === 2 ? 1 : 0.01}
              step={i === 2 ? 1 : "any"}
              max={i === 2 ? MAX_QUANTITY : MAX_PART_IN}
              required
              defaultValue={initialPart[name]}
              onChange={(e) => onChange({ ...part, [name]: e.target.valueAsNumber })}
            />
          </label>
        ))}
      </div>
      <label>
        Who supplies the material?
        <select
          name="materialSource"
          value={part.requesterSuppliesMaterial ? "requester" : "team"}
          onChange={(e) =>
            onChange({ ...part, requesterSuppliesMaterial: e.target.value === "requester" })
          }
        >
          <option value="requester">I’ll bring my own stock</option>
          <option value="team">RoboRacers supplies it</option>
        </select>
      </label>
    </>
  );
}
