import Image from "next/image";
import { sponsors } from "@/lib/sponsors";

export function SponsorGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {sponsors.map((sponsor) => {
        const logo = (
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            fill
            className="object-contain p-6 sm:p-8"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        );

        return (
          <div
            key={sponsor.name}
            className="relative aspect-[4/3] overflow-hidden rounded-xl bg-paper-raised ring-1 ring-white/10"
          >
            {sponsor.url ? (
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${sponsor.name}`}
                className="absolute inset-0 transition-transform hover:scale-[1.03]"
              >
                {logo}
              </a>
            ) : (
              logo
            )}
          </div>
        );
      })}
    </div>
  );
}
