/** Guard against a misconfigured env var pointing the POST somewhere else. */
export function isFormspreeEndpoint(url: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(url);
    return (
      protocol === "https:" && hostname === "formspree.io" && /^\/f\/[A-Za-z0-9_-]+$/.test(pathname)
    );
  } catch {
    return false;
  }
}

/** Guard against a misconfigured env var pointing the POST somewhere else. */
export function isDiscordWebhook(url: string): boolean {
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

export async function sendToFormspree(
  endpoint: string,
  fields: Record<string, string>,
  file: File | null,
  filename: string | null,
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
      // Status only, the body can echo the endpoint back.
      console.error("Formspree rejected the post", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Formspree request failed", error);
    return false;
  }
}

export async function sendToDiscord(
  webhookUrl: string,
  fields: Record<string, string>,
  file: File | null,
  filename: string | null,
): Promise<boolean> {
  const body = new FormData();
  const rows = Object.entries(fields)
    .filter(([key, value]) => key !== "_subject" && value)
    .map(([name, value]) => ({ name, value, inline: false }));
  if (filename) rows.push({ name: "File", value: filename, inline: false });
  const payload = {
    username: "RoboRacers Cut Desk",
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: "New cut request",
        color: 0x7010f0,
        fields: rows,
        timestamp: new Date().toISOString(),
        footer: { text: "roboracers.org/services" },
      },
    ],
  };
  body.append("payload_json", JSON.stringify(payload));
  if (file && filename) body.append("files[0]", file, filename);

  try {
    const response = await fetch(webhookUrl, { method: "POST", body });
    if (!response.ok) {
      // Status only, the body can echo back the webhook URL.
      console.error("Discord webhook rejected the post", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Discord webhook request failed", error);
    return false;
  }
}
