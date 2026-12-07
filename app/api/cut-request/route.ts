import type { NextRequest } from "next/server";
import {
  ACCEPTED_FILE_EXTENSIONS,
  MAX_UPLOAD_BYTES,
  estimateQuote,
  findMaterial,
  findThickness,
  formatUsd,
} from "@/lib/cut-pricing";

import { text, num, safeUrl, safeFilename, hasAcceptedExtension } from "./fields";
import { isFormspreeEndpoint, isDiscordWebhook, sendToDiscord, sendToFormspree } from "./delivery";

function fail(message: string, status: number) {
  return Response.json({ ok: false, error: message }, { status });
}

export async function POST(request: NextRequest) {
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();

  const useFormspree = Boolean(formspreeEndpoint && isFormspreeEndpoint(formspreeEndpoint));
  const useDiscord = Boolean(webhookUrl && isDiscordWebhook(webhookUrl));

  if (formspreeEndpoint && !useFormspree) {
    console.error("FORMSPREE_ENDPOINT is not a https://formspree.io/f/... URL");
  }
  if (webhookUrl && !useDiscord) {
    console.error("DISCORD_WEBHOOK_URL is not a discord.com webhook URL");
  }
  if (!useFormspree && !useDiscord) {
    console.error("No delivery destination configured for /api/cut-request");
    return fail("The request desk isn't configured yet. Please email us instead.", 503);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    // Usually the Vercel body limit rejecting an oversized upload.
    return fail(
      "We couldn’t open the file. Try sharing a Drive link instead.",
      413,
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
      return fail("That file is over 4 MB. Please share it as a Drive link instead.", 413);
    }
    if (!hasAcceptedExtension(upload.name)) {
      return fail(
        `We can't accept that file type. Accepted: ${ACCEPTED_FILE_EXTENSIONS.join(", ")}`,
        400,
      );
    }
    file = upload;
  }

  if (!file && !driveLink) {
    return fail("Please attach a file or share a Drive link.", 400);
  }

  const filename = file ? safeFilename(file.name) : null;

  const job = `${material.name} · ${thickness.label} · ${num(form, "widthIn")}" × ${num(form, "heightIn")}" × ${num(form, "quantity")} pc`;
  const fields = {
    _subject: `Cut request for ${teamName}${teamNumber ? ` (${teamNumber})` : ""}`,
    "Team name": teamName,
    "Team number": teamNumber,
    Discord: discord,
    Phone: phone,
    Job: job,
    Stock: requesterSuppliesMaterial ? "Requester supplies the stock" : "We supply the stock",
    Area: `${quote.areaSqIn} sq in`,
    Estimate: `Labor ${formatUsd(quote.laborUsd)} + material ${formatUsd(quote.materialUsd)} = ${formatUsd(quote.totalUsd)}`,
    "Drive link": driveLink ?? "",
    Notes: notes,
  };

  const [formspreeOk, discordOk] = await Promise.all([
    useFormspree && sendToFormspree(formspreeEndpoint!, fields, file, filename),
    useDiscord && sendToDiscord(webhookUrl!, fields, file, filename),
  ]);

  if (!formspreeOk && !discordOk) {
    return fail("We couldn't send that just now. Please try again shortly.", 502);
  }
  return Response.json({ ok: true });
}
