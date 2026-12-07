"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { tiers } from "@/lib/sponsors";

const reasons = {
  general: "General inquiry",
  sponsorship: "Sponsorship",
  join: "Joining the team",
  collaboration: "Collaboration",
  outreach: "Mentoring / Outreach",
  press: "Press / Media",
};

export function ContactForm() {
  const params = useSearchParams();
  const tier = tiers.find((t) => t.id === params.get("tier"));
  const initial = Object.entries(reasons).find(([key]) => key === params.get("reason"));
  const defaultReason = tier ? reasons.sponsorship : (initial?.[1] ?? reasons.general);
  return <MessageForm key={params.toString()} defaultReason={defaultReason} tier={tier?.name} />;
}

function MessageForm({ defaultReason, tier }: { defaultReason: string; tier?: string }) {
  const [reason, setReason] = useState(defaultReason);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mvzjpjvw", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, _subject: `[RoboRacers] ${reason} from ${fields.name}` }),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setReason(defaultReason);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit}>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Topic
        <select name="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
          {Object.values(reasons).map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      {reason === reasons.sponsorship && (
        <label>
          Sponsorship level
          <select name="tier" defaultValue={tier ?? ""}>
            <option value="">Not sure yet</option>
            {tiers.map((t) => (
              <option value={t.name} key={t.id}>
                {t.name} ({t.amount})
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button className="cta" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && <p role="status">Thanks! Your message has been sent.</p>}
      {status === "error" && (
        <p role="alert">Couldn’t send your message. Please try again or email us directly.</p>
      )}
    </form>
  );
}
