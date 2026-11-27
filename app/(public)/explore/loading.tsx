import { CardGridSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ExploreLoading() {
  return (
    <div
      className="container-page page-top flex flex-col gap-8 pb-12"
      role="status"
      aria-label="Loading"
    >
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="h-13 w-full" />
      <CardGridSkeleton count={6} />
    </div>
  );
}
