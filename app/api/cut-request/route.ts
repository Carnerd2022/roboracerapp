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
 * Receives a fabrication request from /services and delivers it to wherever
 * the team is actually watching:
 *
 *   FORMSPREE_ENDPOINT   emails the request and keeps it, with the attached
 *                        file, in the Formspree submission archive.
 *   DISCORD_WEBHOOK_URL  posts it into the build channel right away, with the
 *                        file attached when it fits through the function.
 *
 * Set either, or both, in the Vercel project (and .env.local for `next dev`).
 * With neither set the form tells people so rather than silently binning what
 * they typed. A request counts as delivered if at least one destination took
 * it, so a Formspree outage can't lose a job that already landed in Discord.
 *
 * Neither may ever be a NEXT_PUBLIC_ variable — that would ship the URL to the
 * browser and let anyone post straight into the channel or the inbox.
 */

const BRAND_PURPLE = 0x7010f0;

/** Guard against a misconfigured env var pointing the POST somewhere else. */
function isFormspreeEndpoint(url: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(url);
    return (
      protocol === "https:" &&
      hostname === "formspree.io" &&
      /^\/f\/[A-Za-z0-9_-]+$/.test(pathname)
    );
  } catch {
    return false;
  }
}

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
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();

  const useFormspree = Boolean(
    formspreeEndpoint && isFormspreeEndpoint(formspreeEndpoint)
  );
  const useDiscord = Boolean(webhookUrl && isDiscordWebhook(webhookUrl));

  if (formspreeEndpoint && !useFormspree) {
    console.error("FORMSPREE_ENDPOINT is not a https://formspree.io/f/... URL");
  }
  if (webhookUrl && !useDiscord) {
    console.error("DISCORD_WEBHOOK_URL is not a discord.com webhook URL");
  }
  if (!useFormspree && !useDiscord) {
    console.error("No delivery destination configured for /api/cut-request");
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

  const jobLine = `${material.name} · ${thickness.label} · ${num(form, "widthIn")}" × ${num(form, "heightIn")}" × ${num(form, "quantity")} pc`;

  // Fire both destinations at once; one being down must not hold up the other.
  const [formspreeOk, discordOk] = await Promise.all([
    useFormspree
      ? sendToFormspree(formspreeEndpoint!, {
          _subject: `Cut request — ${teamName}${teamNumber ? ` (${teamNumber})` : ""}`,
          "Team name": teamName,
          "Team number": teamNumber,
          Discord: discord,
          Phone: phone,
          Job: jobLine,
          Stock: requesterSuppliesMaterial
            ? "Requester supplies the stock"
            : "We supply the stock",
          Area: `${quote.areaSqIn} sq in`,
          Estimate: `Labor ${formatUsd(quote.laborUsd)} + material ${formatUsd(quote.materialUsd)} = ${formatUsd(quote.totalUsd)}`,
          "Drive link": driveLink ?? "",
          Notes: notes,
        }, file, filename)
      : Promise.resolve(false),
    useDiscord
      ? sendToDiscord(webhookUrl!, payload, file, filename)
      : Promise.resolve(false),
  ]);

  if (!formspreeOk && !discordOk) {
    return fail("We couldn't send that just now. Please try again shortly.", 502);
  }

  // One of the two took it, so the job is not lost. Log the other for us.
  if (useFormspree && !formspreeOk) {
    console.error("Formspree did not accept the submission");
  }
  if (useDiscord && !discordOk) {
    console.error("Discord did not accept the submission");
  }

  return Response.json({ ok: true });
}

/**
 * Formspree takes an ordinary multipart form post. The Accept header is what
 * makes it answer with JSON instead of a redirect to its thank-you page.
 *
 * Note that file uploads are a paid Formspree feature — on the free plan the
 * fields still arrive and the file is dropped, which is why the Drive-link
 * field exists either way.
 */
async function sendToFormspree(
  endpoint: string,
  fields: Record<string, string>,
  file: File | null,
  filename: string | null
): Promise<boolean> {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    if (value) body.append(key, value);
  }
  if (file && filename) body.append("file", file, filename);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    if (!response.ok) {
      // Status only — the body can echo the endpoint back.
      console.error("Formspree rejected the post", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Formspree request failed", error);
    return false;
  }
}

async function sendToDiscord(
  webhookUrl: string,
  payload: unknown,
  file: File | null,
  filename: string | null
): Promise<boolean> {
  const body = new FormData();
  body.append("payload_json", JSON.stringify(payload));
  if (file && filename) body.append("files[0]", file, filename);

  try {
    const response = await fetch(webhookUrl, { method: "POST", body });
    if (!response.ok) {
      // Status only — the body can echo back the webhook URL.
      console.error("Discord webhook rejected the post", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Discord webhook request failed", error);
    return false;
  }
}
