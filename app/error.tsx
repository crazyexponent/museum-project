"use client";

import { TriangleAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { ROUTES } from "@/lib/navigation";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="container-page page-top pb-12">
      <EmptyState
        icon={TriangleAlert}
        title="Something went wrong"
        message="An unexpected error interrupted your visit. You can try again or return to the lobby."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={reset}>Try again</Button>
            <Button href={ROUTES.home} variant="ghost">
              Return to the lobby
            </Button>
          </div>
        }
      />
    </div>
  );
}
