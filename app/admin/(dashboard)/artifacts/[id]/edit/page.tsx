import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArtifactForm from "@/features/admin/ArtifactForm";
import { artifactToValues } from "@/features/admin/form";
import { getAllArtifacts } from "@/lib/artifacts";
import { requireAdminPage } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit artifact" };

export const dynamic = "force-dynamic";

interface EditArtifactPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArtifactPage({ params }: EditArtifactPageProps) {
  await requireAdminPage();
  const { id } = await params;
  const artifacts = await getAllArtifacts();
  const artifact = artifacts.find((item) => item.id === id);
  if (!artifact) notFound();

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-serif text-4xl text-ivory">Edit {artifact.name}</h1>
      <ArtifactForm
        mode="edit"
        initialValues={artifactToValues(artifact)}
        relatedOptions={artifacts.map(({ id: itemId, name }) => ({ id: itemId, name }))}
      />
    </div>
  );
}
