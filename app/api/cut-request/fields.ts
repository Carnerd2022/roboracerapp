import { ACCEPTED_FILE_EXTENSIONS } from "@/lib/cut-pricing";

/** Trim, collapse control characters, and cap length. */
export function text(form: FormData, key: string, maxLen: number): string {
  const raw = form.get(key);
  if (typeof raw !== "string") return "";
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen)}…` : cleaned;
}

export function num(form: FormData, key: string): number {
  const raw = form.get(key);
  return typeof raw === "string" ? Number(raw) : NaN;
}

/** Only keep http(s) links, so we never render a javascript: or data: URL. */
export function safeUrl(value: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function safeFilename(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "upload";
  const cleaned = base.replace(/[^A-Za-z0-9._-]/g, "_");
  return cleaned.slice(0, 80) || "upload";
}

export function hasAcceptedExtension(name: string): boolean {
  const lower = name.toLowerCase();
  return ACCEPTED_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}
