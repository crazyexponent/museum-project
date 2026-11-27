import { Skeleton } from "@/components/ui/Skeleton";

export default function ARLoading() {
  return (
    <div
      className="container-page page-top grid gap-10 pb-12 lg:grid-cols-2"
      role="status"
      aria-label="Loading"
    >
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-4 w-full" />
      </div>
      <Skeleton className="h-60 w-full rounded-lg" />
    </div>
  );
}
