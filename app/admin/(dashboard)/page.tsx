import { CircleCheck, Package, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ArtifactTable from "@/features/admin/ArtifactTable";
import { getAllArtifacts } from "@/lib/artifacts";
import { requireAdminPage } from "@/lib/auth";
import { ROUTES } from "@/lib/navigation";

export const dynamic = "force-dynamic";

interface AdminPageProps {
  searchParams: Promise<{ notice?: string }>;
}

const notices: Record<string, string> = {
  created: "Artifact created.",
  updated: "Changes saved.",
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  await requireAdminPage();
  const { notice } = await searchParams;
  const artifacts = await getAllArtifacts();
  const message = notice ? notices[notice] : undefined;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl text-ivory">Artifacts</h1>
          <p className="mt-1 text-muted">{artifacts.length} in the collection</p>
        </div>
        <Button href={ROUTES.adminNewArtifact}>
          <Plus className="size-4" aria-hidden="true" />
          New artifact
        </Button>
      </div>

      {message ? (
        <p
          role="status"
          className="flex items-center gap-2 rounded-md border border-success/40 bg-success/10 px-4 py-3 text-sm text-success"
        >
          <CircleCheck className="size-4" aria-hidden="true" />
          {message}
        </p>
      ) : null}

      {artifacts.length === 0 ? (
        <EmptyState
          icon={Package}
          title="The collection is empty"
          message="Add the first artifact to start building the museum."
          action={<Button href={ROUTES.adminNewArtifact}>Add artifact</Button>}
        />
      ) : (
        <ArtifactTable artifacts={artifacts} />
      )}
    </div>
  );
}
