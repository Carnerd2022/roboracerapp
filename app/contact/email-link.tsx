"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function EmailLink({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it.");
    }
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <a className="font-bold text-[#b08aff] hover:underline" href={`mailto:${email}`}>
        {email}
      </a>
      <button className="p-2" aria-label="Copy email address" onClick={copy}>
        {status === "Copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status" className="text-sm">
        {status}
      </span>
    </div>
  );
}
