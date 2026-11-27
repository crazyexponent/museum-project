import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import DeleteButton from "@/features/admin/DeleteButton";
import { getGallery } from "@/lib/galleries";
import { adminEditPath, artifactPath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

export default function ArtifactTable({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <div className="hairline overflow-x-auto rounded-lg bg-surface">
      <table className="w-full min-w-176 text-left text-sm">
        <thead className="border-b border-ivory/10 text-xs uppercase tracking-[0.18em] text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Artifact
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Gallery
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Category
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Date
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ivory/10">
          {artifacts.map((artifact) => (
            <tr key={artifact.id} className="transition-colors hover:bg-ivory/5">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-sm bg-charcoal">
                    <Image
                      src={artifact.image.src}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <Link
                      href={artifactPath(artifact.id)}
                      className="text-ivory hover:text-gold"
                    >
                      {artifact.name}
                    </Link>
                    <p className="text-xs text-muted">{artifact.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-ivory/80">
                {getGallery(artifact.gallery).name}
              </td>
              <td className="px-4 py-3 text-ivory/80">{artifact.category}</td>
              <td className="px-4 py-3 text-ivory/80">{artifact.date}</td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  <Link
                    href={adminEditPath(artifact.id)}
                    aria-label={`Edit ${artifact.name}`}
                    className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-gold/15 hover:text-gold"
                  >
                    <Pencil className="size-4" aria-hidden="true" />
                  </Link>
                  <DeleteButton id={artifact.id} name={artifact.name} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
