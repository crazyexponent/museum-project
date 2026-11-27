import Link from "next/link";
import { Landmark } from "lucide-react";
import { GALLERY_LIST } from "@/lib/galleries";
import { getAllArtifacts } from "@/lib/artifacts";
import { FOOTER_LINKS, ROUTES, explorePath } from "@/lib/navigation";

export default async function Footer() {
  const artifacts = await getAllArtifacts();

  return (
    <footer className="mt-24 print:hidden border-t border-gold/20 bg-surface">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Link
            href={ROUTES.home}
            className="flex items-center gap-2 font-serif text-3xl text-ivory"
          >
            <Landmark className="size-7 text-gold" aria-hidden="true" />
            Heritage
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            An AR-based interactive museum guide. Scan an exhibit, read its story and
            explore four galleries of world history. Built by four B.Tech CSE students as
            a ReactJS and Next.js project.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Galleries
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            {GALLERY_LIST.map((gallery) => (
              <li key={gallery.id}>
                <Link
                  href={explorePath({ gallery: gallery.id })}
                  className="text-ivory/80 transition-colors hover:text-gold"
                >
                  {gallery.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {FOOTER_LINKS.slice(0, 2).map((group) => (
          <div key={group.title}>
            <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold">
              {group.title}
            </h2>
            <ul className="flex flex-col gap-3 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-page border-t border-ivory/10 py-8">
        <details className="group mb-6 text-sm text-muted">
          <summary className="cursor-pointer text-ivory/80 transition-colors hover:text-gold">
            Image credits
          </summary>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {artifacts.map((artifact) => (
              <li key={artifact.id}>
                <span className="text-ivory/80">{artifact.name}</span>
                {": "}
                <a
                  href={artifact.image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold/40 underline-offset-2 hover:text-gold"
                >
                  {artifact.image.credit}
                </a>
                {` (${artifact.image.license})`}
              </li>
            ))}
          </ul>
        </details>
        <div className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Heritage is a college project and not a real museum.</p>
          <Link
            href={FOOTER_LINKS[2].links[0].href}
            className="transition-colors hover:text-gold"
          >
            {FOOTER_LINKS[2].links[0].label}
          </Link>
        </div>
      </div>
    </footer>
  );
}
