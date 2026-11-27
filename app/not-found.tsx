import { Compass } from "lucide-react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { ROUTES } from "@/lib/navigation";

export default function NotFound() {
  return (
    <div className="container-page page-top pb-12">
      <EmptyState
        icon={Compass}
        title="This gallery does not exist"
        message="The page you are looking for has moved or was never part of the museum."
        action={<Button href={ROUTES.home}>Return to the lobby</Button>}
      />
    </div>
  );
}
