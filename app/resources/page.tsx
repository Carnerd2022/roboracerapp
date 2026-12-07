import { PageHeading } from "@/components/page-heading";
import { resourceCategories } from "./links";

export const metadata = { title: "Resources" };

export default function ResourcesPage() {
  return (
    <div className="wrap page">
      <PageHeading title="FTC resources">
        New to FTC? Start with{" "}
        <a className="underline" href="https://gm0.org/">
          Game Manual 0
        </a>{" "}
        for a walkthrough of your first build, then check the official game manual for this season’s
        rules.
      </PageHeading>
      {resourceCategories.map((group) => (
        <section
          id={group.id}
          key={group.label}
          className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]"
        >
          <h2 className="text-3xl">{group.label}</h2>
          <ul className="divide-y divide-white/15">
            {group.links.map((link) => (
              <li key={link.url}>
                <a className="block py-5 hover:text-[#c4a7ff]" href={link.url}>
                  <div>
                    <h3 className="text-xl underline decoration-white/25 underline-offset-4">
                      {link.name}
                    </h3>
                    <p className="mt-2 text-sm">{link.description}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
