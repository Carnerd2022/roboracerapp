import { siteConfig } from "@/lib/site-config";

export function SocialLinks() {
  return (
    <div className="flex items-center">
      <a
        href={siteConfig.social.instagram}
        aria-label="RoboRacers on Instagram"
        className="p-2 hover:bg-white/10 hover:text-[#c3a4ff]"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="2" y="2" width="20" height="20" rx="5.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href={siteConfig.social.youtube}
        aria-label="RoboRacers on YouTube"
        className="p-2 hover:bg-white/10 hover:text-[#c3a4ff]"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        >
          <path d="M2 7Q2.3 4.7 5 4.5Q12 3.8 19 4.5Q21.7 4.7 22 7Q23 12 22 17Q21.7 19.3 19 19.5Q12 20.2 5 19.5Q2.3 19.3 2 17Q1 12 2 7Z" />
          <path d="M10 8.4V15.6L16 12Z" />
        </svg>
      </a>
    </div>
  );
}
