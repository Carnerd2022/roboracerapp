"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Scissors,
  Ruler,
  Layers,
  Package,
  Upload,
  Link2,
  CircleDollarSign,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Send,
  MessageSquare,
  Info,
} from "lucide-react";
import {
  ACCEPTED_FILE_EXTENSIONS,
  LABOR_FEE_USD,
  MATERIALS,
  MAX_PART_IN,
  MAX_QUANTITY,
  MAX_UPLOAD_BYTES,
  estimateQuote,
  findMaterial,
  formatUsd,
  type MaterialId,
} from "@/lib/cut-pricing";

const MATERIAL_ICONS = {
  plywood: Layers,
  aluminum: Package,
  acrylic: Ruler,
} as const;

const STEPS = [
  {
    title: "Send us the job",
    body: "Pick your material, drop in the part size, and attach a DXF, STEP or SVG. Files over 4 MB go in as a Drive link instead.",
  },
  {
    title: "We confirm in Discord",
    body: "Your request lands in our build channel straight away. We'll message you to confirm the final price and a turnaround before anything gets cut.",
  },
  {
    title: "Pick it up",
    body: "We're in Dublin, CA and we're at most East Bay League events — easiest handoff is usually at a meet.",
  },
];

export default function ServicesPage() {
  const formRef = useRef<HTMLFormElement>(null);

  const [materialId, setMaterialId] = useState<MaterialId>("plywood");
  const [thickness, setThickness] = useState(MATERIALS[0].thicknesses[1].label);
  const [requesterSupplies, setRequesterSupplies] = useState(true);
  const [widthIn, setWidthIn] = useState("6");
  const [heightIn, setHeightIn] = useState("4");
  const [quantity, setQuantity] = useState("1");
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileTooBig, setFileTooBig] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const material = findMaterial(materialId) ?? MATERIALS[0];

  const quote = useMemo(
    () =>
      estimateQuote({
        materialId,
        thicknessLabel: thickness,
        widthIn: Number(widthIn),
        heightIn: Number(heightIn),
        quantity: Number(quantity),
        requesterSuppliesMaterial: requesterSupplies,
      }),
    [materialId, thickness, widthIn, heightIn, quantity, requesterSupplies]
  );

  // Changing material has to reset thickness, since the options differ.
  function handleMaterialChange(next: MaterialId) {
    const nextMaterial = findMaterial(next) ?? MATERIALS[0];
    setMaterialId(next);
    setThickness(nextMaterial.thicknesses[0].label);
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0] ?? null;
    setFileName(picked?.name ?? null);
    setFileTooBig(Boolean(picked && picked.size > MAX_UPLOAD_BYTES));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    // Too large to pass through a serverless function — the Drive link carries it.
    if (fileTooBig) data.delete("file");

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/cut-request", {
        method: "POST",
        body: data,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        setErrorMessage(
          result.error ?? "Something went wrong. Please try again."
        );
        setStatus("error");
        return;
      }

      formRef.current?.reset();
      setFileName(null);
      setFileTooBig(false);
      setStatus("sent");
    } catch {
      setErrorMessage("Network error — please check your connection.");
      setStatus("error");
    }
  }

  return (
    <div className="relative min-h-screen pt-32 pb-24">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-purple-500" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-purple-400 uppercase">
            Services // Fabrication
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
        >
          Send us a file.
          <span className="block text-purple-400 glow-purple">
            We&apos;ll cut it.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg lg:text-xl text-purple-100/70 max-w-3xl leading-relaxed mb-16"
        >
          Not every team has a shop. We do &mdash; so we cut wood, aluminum and
          acrylic for other FIRST teams at cost. Bring your own stock and you
          only cover the{" "}
          <span className="text-white font-medium">
            {formatUsd(LABOR_FEE_USD)}
          </span>{" "}
          that machine time and electricity run us.
        </motion.p>

        {/* Capability cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-20">
          {MATERIALS.map((entry, index) => {
            const Icon = MATERIAL_ICONS[entry.id];
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.08 * index }}
                className="relative p-5 rounded-lg bg-purple-950/20 border border-purple-900/50 overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-purple-600" />
                <Icon size={20} className="text-purple-400 mb-3" />
                <h3 className="font-display text-lg text-white mb-1">
                  {entry.name}
                </h3>
                <p className="text-sm text-purple-100/60 mb-3">{entry.blurb}</p>
                <div className="flex flex-wrap gap-1.5">
                  {entry.thicknesses.map((option) => (
                    <span
                      key={option.label}
                      className="text-[10px] font-mono px-2 py-1 rounded-full bg-purple-900/30 border border-purple-700/50 text-purple-300"
                    >
                      {option.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Form + estimate */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start mb-24">
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-8"
          >
            {/* Honeypot — hidden from people, catches bots. */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <Section icon={Scissors} title="The cut">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Material" htmlFor="materialId">
                  <select
                    id="materialId"
                    name="materialId"
                    value={materialId}
                    onChange={(e) =>
                      handleMaterialChange(e.target.value as MaterialId)
                    }
                    className={inputClass}
                  >
                    {MATERIALS.map((entry) => (
                      <option key={entry.id} value={entry.id}>
                        {entry.name}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Thickness" htmlFor="thickness">
                  <select
                    id="thickness"
                    name="thickness"
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    className={inputClass}
                  >
                    {material.thicknesses.map((option) => (
                      <option key={option.label} value={option.label}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Field label={`Width (in)`} htmlFor="widthIn">
                  <input
                    id="widthIn"
                    name="widthIn"
                    type="number"
                    min="0.25"
                    max={MAX_PART_IN}
                    step="0.25"
                    required
                    value={widthIn}
                    onChange={(e) => setWidthIn(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label={`Height (in)`} htmlFor="heightIn">
                  <input
                    id="heightIn"
                    name="heightIn"
                    type="number"
                    min="0.25"
                    max={MAX_PART_IN}
                    step="0.25"
                    required
                    value={heightIn}
                    onChange={(e) => setHeightIn(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field label="Quantity" htmlFor="quantity">
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    max={MAX_QUANTITY}
                    step="1"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>

              <p className="text-xs text-purple-100/50">
                Use the bounding box of one part &mdash; the largest width and
                height it occupies. Max {MAX_PART_IN}&quot; on a side.
              </p>

              <fieldset className="space-y-2">
                <legend className="font-mono text-[10px] tracking-[0.2em] text-purple-400 uppercase mb-2">
                  Material
                </legend>
                <RadioCard
                  name="materialSource"
                  value="requester"
                  checked={requesterSupplies}
                  onChange={() => setRequesterSupplies(true)}
                  title="I'll bring my own stock"
                  detail={`You only pay the ${formatUsd(LABOR_FEE_USD)} labor fee.`}
                />
                <RadioCard
                  name="materialSource"
                  value="team"
                  checked={!requesterSupplies}
                  onChange={() => setRequesterSupplies(false)}
                  title="RoboRacers supplies it"
                  detail="We add what the stock costs us — no markup."
                />
              </fieldset>
            </Section>

            <Section icon={Upload} title="Your file">
              <Field label="CAD file" htmlFor="file">
                <input
                  id="file"
                  name="file"
                  type="file"
                  accept={ACCEPTED_FILE_EXTENSIONS.join(",")}
                  onChange={handleFileChange}
                  className="w-full text-sm text-purple-100/70 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-purple-600 file:text-white hover:file:bg-purple-500 file:cursor-pointer cursor-pointer"
                />
              </Field>
              <p className="text-xs text-purple-100/50">
                {ACCEPTED_FILE_EXTENSIONS.join(", ")} &middot; up to 4 MB
              </p>

              {fileTooBig && (
                <div className="flex gap-3 p-4 rounded-lg bg-amber-950/30 border border-amber-600/50">
                  <AlertTriangle
                    size={18}
                    className="text-amber-400 shrink-0 mt-0.5"
                  />
                  <div className="text-sm">
                    <p className="text-amber-200 font-medium mb-1">
                      {fileName} is over 4 MB.
                    </p>
                    <p className="text-amber-100/70">
                      That&apos;s too big to send through the form. Upload it to
                      Drive and paste a share link below instead.
                    </p>
                  </div>
                </div>
              )}

              <Field
                label={fileTooBig ? "Drive link (required)" : "…or a Drive link"}
                htmlFor="driveLink"
              >
                <div className="relative">
                  <Link2
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none"
                  />
                  <input
                    id="driveLink"
                    name="driveLink"
                    type="url"
                    required={fileTooBig}
                    placeholder="https://drive.google.com/…"
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </Field>
              <p className="text-xs text-purple-100/50">
                Make sure link sharing is on, or we won&apos;t be able to open
                it.
              </p>
            </Section>

            <Section icon={MessageSquare} title="How we reach you">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Team name" htmlFor="teamName">
                  <input
                    id="teamName"
                    name="teamName"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="The Janitors"
                    className={inputClass}
                  />
                </Field>
                <Field label="Team number" htmlFor="teamNumber">
                  <input
                    id="teamNumber"
                    name="teamNumber"
                    type="text"
                    maxLength={20}
                    placeholder="36721"
                    className={inputClass}
                  />
                </Field>
                <Field label="Discord handle" htmlFor="discord">
                  <input
                    id="discord"
                    name="discord"
                    type="text"
                    maxLength={60}
                    placeholder="yourname"
                    className={inputClass}
                  />
                </Field>
                <Field label="Phone (optional)" htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    maxLength={30}
                    placeholder="(925) 555-0101"
                    className={inputClass}
                  />
                </Field>
              </div>
              <p className="text-xs text-purple-100/50">
                One of the two is enough &mdash; Discord is usually fastest.
              </p>

              <Field label="Anything else?" htmlFor="notes">
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  maxLength={900}
                  placeholder="Tolerances, deadlines, which meet you'd like to pick up at…"
                  className={`${inputClass} resize-y`}
                />
              </Field>
            </Section>

            <div className="space-y-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-md transition-all hover:shadow-xl hover:shadow-purple-600/30"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send the request
                  </>
                )}
              </button>

              {status === "sent" && (
                <div
                  role="status"
                  className="flex gap-3 p-4 rounded-lg bg-green-950/30 border border-green-600/50"
                >
                  <CheckCircle2
                    size={18}
                    className="text-green-400 shrink-0 mt-0.5"
                  />
                  <div className="text-sm">
                    <p className="text-green-200 font-medium mb-1">
                      Request sent.
                    </p>
                    <p className="text-green-100/70">
                      It&apos;s in our build channel now. We&apos;ll reach out to
                      confirm the price and timing before we cut anything.
                    </p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex gap-3 p-4 rounded-lg bg-red-950/30 border border-red-600/50"
                >
                  <AlertTriangle
                    size={18}
                    className="text-red-400 shrink-0 mt-0.5"
                  />
                  <p className="text-sm text-red-100/80">{errorMessage}</p>
                </div>
              )}
            </div>
          </motion.form>

          {/* Live estimate */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 lg:sticky lg:top-28"
          >
            <div className="relative rounded-xl border border-purple-900/50 bg-gradient-to-br from-purple-950/50 to-black overflow-hidden">
              <div className="absolute inset-0 carbon-fiber opacity-10" />

              <div className="relative p-6 lg:p-7">
                <div className="flex items-center gap-2 mb-6">
                  <CircleDollarSign size={16} className="text-purple-400" />
                  <span className="font-mono text-[10px] tracking-[0.25em] text-purple-400 uppercase">
                    Estimate
                  </span>
                </div>

                {quote ? (
                  <>
                    <div className="font-display text-5xl font-bold text-white mb-1 tabular-nums">
                      {formatUsd(quote.totalUsd)}
                    </div>
                    <p className="text-sm text-purple-100/50 mb-6">
                      {quote.areaSqIn} sq in of {material.name.toLowerCase()}
                    </p>

                    <dl className="space-y-2 text-sm border-t border-purple-900/50 pt-4">
                      <Row
                        label="Labor & electricity"
                        value={formatUsd(quote.laborUsd)}
                      />
                      <Row
                        label={
                          requesterSupplies
                            ? "Material (you supply)"
                            : "Material (we supply)"
                        }
                        value={formatUsd(quote.materialUsd)}
                      />
                      <div className="flex justify-between pt-3 mt-1 border-t border-purple-900/50">
                        <dt className="font-display text-white">Total</dt>
                        <dd className="font-display text-white tabular-nums">
                          {formatUsd(quote.totalUsd)}
                        </dd>
                      </div>
                    </dl>
                  </>
                ) : (
                  <p className="text-purple-100/60 text-sm py-8">
                    Fill in a material, size and quantity to see an estimate.
                  </p>
                )}

                <div className="flex gap-2.5 mt-6 pt-5 border-t border-purple-900/50">
                  <Info size={14} className="text-purple-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-purple-100/55 leading-relaxed">
                    This is an estimate, not a bill. We&apos;ll confirm the real
                    number with you in Discord before anything gets cut &mdash;
                    complicated parts take longer, and stock prices move.
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* How it works */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10"
          >
            How it works.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="relative p-6 rounded-lg bg-purple-950/20 border border-purple-900/50 overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-purple-600" />
                <div className="font-mono text-[10px] text-purple-500/70 mb-3">
                  0{index + 1}
                </div>
                <h3 className="font-display text-lg text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-purple-100/60 leading-relaxed">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const inputClass =
  "w-full px-3.5 py-2.5 rounded-md bg-black/50 border border-purple-900/60 text-white placeholder:text-purple-100/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-colors";

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5 pb-1">
        <Icon size={16} className="text-purple-400" />
        <h2 className="font-display text-xl text-white">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={htmlFor}
        className="block font-mono text-[10px] tracking-[0.2em] text-purple-400 uppercase"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function RadioCard({
  name,
  value,
  checked,
  onChange,
  title,
  detail,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  detail: string;
}) {
  return (
    <label
      className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
        checked
          ? "bg-purple-900/30 border-purple-500/70"
          : "bg-black/30 border-purple-900/50 hover:border-purple-700/60"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="mt-1 accent-purple-500"
      />
      <span>
        <span className="block text-white text-sm font-medium">{title}</span>
        <span className="block text-purple-100/60 text-xs mt-0.5">
          {detail}
        </span>
      </span>
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-purple-100/60">{label}</dt>
      <dd className="text-purple-100/90 tabular-nums">{value}</dd>
    </div>
  );
}
