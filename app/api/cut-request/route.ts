import type { NextRequest } from "next/server";
import {
  ACCEPTED_FILE_EXTENSIONS,
  MAX_UPLOAD_BYTES,
  estimateQuote,
  findMaterial,
  findThickness,
  formatUsd,
} from "@/lib/cut-pricing";

/**
 * Receives a fabrication request from /services and posts it into the team's
 * Discord channel via an incoming webhook, with the CAD file attached when it
 * is small enough to fit through a serverless function.
 *
 * Set DISCORD_WEBHOOK_URL in the Vercel project (and .env.local for `next dev`).
 * It must never be a NEXT_PUBLIC_ variable — that would ship it to the browser
 * and let anyone post into the channel.
 */

const BRAND_PURPLE = 0x7010f0;

/** Guard against a misconfigured env var pointing the POST somewhere else. */
function isDiscordWebhook(url: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(url);
    return (
      protocol === "https:" &&
      (hostname === "discord.com" || hostname === "discordapp.com") &&
      pathname.startsWith("/api/webhooks/")
    );
  } catch {
    return false;
  }
}

/** Trim, collapse control characters, and cap length. */
function text(form: FormData, key: string, maxLen: number): string {
  const raw = form.get(key);
  if (typeof raw !== "string") return "";
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen)}…` : cleaned;
}

function num(form: FormData, key: string): number {
  const raw = form.get(key);
  return typeof raw === "string" ? Number(raw) : NaN;
}

/** Only keep http(s) links, so we never render a javascript: or data: URL. */
function safeUrl(value: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function safeFilename(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "upload";
  const cleaned = base.replace(/[^A-Za-z0-9._-]/g, "_");
  return cleaned.slice(0, 80) || "upload";
}

function hasAcceptedExtension(name: string): boolean {
  const lower = name.toLowerCase();
  return ACCEPTED_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function fail(message: string, status: number) {
  return Response.json({ ok: false, error: message }, { status });
}

export async function POST(request: NextRequest) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl || !isDiscordWebhook(webhookUrl)) {
    console.error(
      "DISCORD_WEBHOOK_URL is missing or is not a discord.com webhook URL"
    );
    return fail(
      "The request desk isn't configured yet. Please email us instead.",
      503
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    // Usually the Vercel body limit rejecting an oversized upload.
    return fail(
      "We couldn't read that submission — the file may be too large. Share a Drive link instead.",
      413
    );
  }

  // Honeypot: a field hidden from humans. Pretend success so bots don't retry.
  if (text(form, "company", 50)) {
    return Response.json({ ok: true });
  }

  const teamName = text(form, "teamName", 80);
  const teamNumber = text(form, "teamNumber", 20);
  const discord = text(form, "discord", 60);
  const phone = text(form, "phone", 30);
  const notes = text(form, "notes", 900);
  const driveLink = safeUrl(text(form, "driveLink", 500));

  if (!teamName) return fail("Please tell us who the request is from.", 400);
  if (!discord && !phone) {
    return fail("Please leave a Discord handle or a phone number.", 400);
  }

  const materialId = text(form, "materialId", 30);
  const thicknessLabel = text(form, "thickness", 20);
  const requesterSuppliesMaterial = form.get("materialSource") === "requester";

  const material = findMaterial(materialId);
  if (!material) return fail("Please choose a material.", 400);

  const thickness = findThickness(material, thicknessLabel);
  if (!thickness) return fail("Please choose a thickness.", 400);

  // Recompute rather than trusting anything the browser sent.
  const quote = estimateQuote({
    materialId,
    thicknessLabel,
    widthIn: num(form, "widthIn"),
    heightIn: num(form, "heightIn"),
    quantity: num(form, "quantity"),
    requesterSuppliesMaterial,
  });
  if (!quote) return fail("Please check the part size and quantity.", 400);

  const upload = form.get("file");
  let file: File | null = null;
  if (upload instanceof File && upload.size > 0) {
    if (upload.size > MAX_UPLOAD_BYTES) {
      return fail(
        "That file is over 4 MB. Please share it as a Drive link instead.",
        413
      );
    }
    if (!hasAcceptedExtension(upload.name)) {
      return fail(
        `We can't accept that file type. Accepted: ${ACCEPTED_FILE_EXTENSIONS.join(", ")}`,
        400
      );
    }
    file = upload;
  }

  if (!file && !driveLink) {
    return fail("Please attach a file or share a Drive link.", 400);
  }

  const filename = file ? safeFilename(file.name) : null;

  const embed = {
    title: "New cut request",
    color: BRAND_PURPLE,
    fields: [
      {
        name: "From",
        value: [teamNumber ? `Team ${teamNumber}` : null, teamName]
          .filter(Boolean)
          .join(" · "),
        inline: false,
      },
      {
        name: "Contact",
        value: [discord ? `Discord: ${discord}` : null, phone ? `Phone: ${phone}` : null]
          .filter(Boolean)
          .join("\n"),
        inline: false,
      },
      {
        name: "Job",
        value: [
          `${material.name} · ${thickness.label}`,
          `${num(form, "widthIn")}" × ${num(form, "heightIn")}" × ${num(form, "quantity")} pc`,
          `${quote.areaSqIn} sq in total`,
          requesterSuppliesMaterial
            ? "Requester supplies the stock"
            : "We supply the stock",
        ].join("\n"),
        inline: false,
      },
      {
        name: "Estimate",
        value: [
          `Labor ${formatUsd(quote.laborUsd)}`,
          `Material ${formatUsd(quote.materialUsd)}`,
          `**Total ${formatUsd(quote.totalUsd)}**`,
        ].join("\n"),
        inline: false,
      },
      {
        name: "Files",
        value: filename
          ? `Attached: \`${filename}\``
          : `Drive link: ${driveLink}`,
        inline: false,
      },
    ],
    timestamp: new Date().toISOString(),
    footer: { text: "roboracers.org/services" },
  };

  if (notes) {
    embed.fields.push({ name: "Notes", value: notes, inline: false });
  }

  const payload = {
    username: "RoboRacers Cut Desk",
    embeds: [embed],
    // Stops anyone pasting @everyone into a form field and pinging the server.
    allowed_mentions: { parse: [] as string[] },
  };

  const body = new FormData();
  body.append("payload_json", JSON.stringify(payload));
  if (file && filename) {
    body.append("files[0]", file, filename);
  }

  let discordResponse: Response;
  try {
    discordResponse = await fetch(webhookUrl, { method: "POST", body });
  } catch (error) {
    console.error("Discord webhook request failed", error);
    return fail("We couldn't reach Discord. Please try again shortly.", 502);
  }

  if (!discordResponse.ok) {
    // Log the status only — the body can echo back the webhook URL.
    console.error("Discord webhook rejected the post", discordResponse.status);
    return fail("We couldn't reach Discord. Please try again shortly.", 502);
  }

  return Response.json({ ok: true });
}
