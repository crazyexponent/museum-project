import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden="true" className={cn("skeleton rounded-md", className)} />;
}

export function CardSkeleton() {
  return (
    <div
      className="hairline overflow-hidden rounded-lg bg-surface"
      role="status"
      aria-label="Loading artifact"
    >
      <Skeleton className="aspect-4/3 w-full rounded-none" />
      <div className="flex flex-col gap-3 p-5">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div
      className="container-page page-top grid gap-10 pb-16 lg:grid-cols-2"
      role="status"
      aria-label="Loading"
    >
      <Skeleton className="aspect-4/3 w-full rounded-lg" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-3 w-1/4" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="mt-4 h-11 w-48" />
      </div>
    </div>
  );
}
