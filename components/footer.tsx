import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const { instagram, youtube, email } = siteConfig.social;
  return (
    <footer className="border-t border-white/15 py-12">
      <div className="wrap flex flex-wrap justify-between gap-8 text-sm">
        <div>
          <Link className="text-lg font-extrabold" href="/">
            {siteConfig.teamName} #{siteConfig.teamNumber}
          </Link>
          <p className="mt-1">Dublin, California · Est. 2019</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.name}
            </Link>
          ))}
        </nav>
        <div>
          <a href={`mailto:${email}`}>{email}</a>
          <div className="mt-2 flex gap-5">
            <a href={instagram}>Instagram</a>
            <a href={youtube}>YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
