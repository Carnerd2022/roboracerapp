"use client";

import { useState } from "react";
import { ACCEPTED_FILE_EXTENSIONS, MAX_UPLOAD_BYTES } from "@/lib/cut-pricing";
import { PartFields, initialPart } from "./part-fields";
import { Estimate } from "./estimate";

export function CutForm() {
  const [part, setPart] = useState(initialPart);
  const [tooBig, setTooBig] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("file");
    if (tooBig) data.delete("file");
    setStatus("idle");
    if (!(file instanceof File && file.size && !tooBig) && !data.get("driveLink")) {
      return setError("Please attach a file or share a Drive link.");
    }
    if (!data.get("discord") && !data.get("phone"))
      return setError("Please enter a Discord handle or phone number.");
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/cut-request", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.error || "Please try again later.");
        setStatus("idle");
        return;
      }
      form.reset();
      setTooBig(false);
      setPart(initialPart);
      setStatus("sent");
    } catch {
      setError("Couldn’t send your request. Please try again or email us.");
      setStatus("idle");
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-[3fr_2fr] lg:gap-20">
      <form onSubmit={submit}>
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <PartFields part={part} onChange={setPart} />
        <h2 className="mt-6 text-3xl">Your file</h2>
        <label>
          CAD file (up to 4 MB)
          <input
            type="file"
            name="file"
            accept={ACCEPTED_FILE_EXTENSIONS.join(",")}
            onChange={(e) => setTooBig((e.target.files?.[0]?.size ?? 0) > MAX_UPLOAD_BYTES)}
          />
        </label>
        {tooBig && (
          <p role="alert">That file is too large to attach. Please share a Drive link instead.</p>
        )}
        <label>
          {tooBig ? "Drive link (required)" : "Or share a Drive link"}
          <input
            type="url"
            name="driveLink"
            required={tooBig}
            placeholder="https://drive.google.com/…"
          />
        </label>
        <p>Enable link sharing so we can open the file.</p>
        <h2 className="mt-6 text-3xl">Team details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            Team name
            <input name="teamName" maxLength={80} required />
          </label>
          <label>
            Team number
            <input name="teamNumber" maxLength={20} />
          </label>
          <label>
            Discord handle
            <input name="discord" maxLength={60} />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" maxLength={30} />
          </label>
        </div>
        <p>Leave a Discord handle or phone number so we can confirm your request.</p>
        <label>
          Notes
          <textarea name="notes" rows={3} maxLength={900} />
        </label>
        <button className="cta" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send cut request"}
        </button>
        {error && <p role="alert">{error}</p>}
        {status === "sent" && <p role="status">Request sent. We’ll contact you to confirm the job.</p>}
      </form>
      <Estimate part={part} />
    </div>
  );
}
