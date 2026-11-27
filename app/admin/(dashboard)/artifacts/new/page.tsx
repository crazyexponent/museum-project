import type { Metadata } from "next";
import ArtifactForm from "@/features/admin/ArtifactForm";
import { emptyArtifactValues } from "@/features/admin/form";
import { getAllArtifacts } from "@/lib/artifacts";
import { requireAdminPage } from "@/lib/auth";

export const metadata: Metadata = { title: "New artifact" };

export const dynamic = "force-dynamic";

export default async function NewArtifactPage() {
  await requireAdminPage();
  const artifacts = await getAllArtifacts();

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-serif text-4xl text-ivory">New artifact</h1>
      <ArtifactForm
        mode="create"
        initialValues={emptyArtifactValues}
        relatedOptions={artifacts.map(({ id, name }) => ({ id, name }))}
      />
    </div>
  );
}
