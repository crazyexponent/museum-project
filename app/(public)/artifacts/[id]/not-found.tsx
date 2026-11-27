import { SearchX } from "lucide-react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { ROUTES } from "@/lib/navigation";

export default function ArtifactNotFound() {
  return (
    <div className="container-page page-top pb-12">
      <EmptyState
        icon={SearchX}
        title="Artifact not found"
        message="This artifact is not in the collection. It may have been removed or the link may be wrong."
        action={<Button href={ROUTES.explore}>Browse the collection</Button>}
      />
    </div>
  );
}
