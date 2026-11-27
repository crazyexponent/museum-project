import { Skeleton } from "@/components/ui/Skeleton";

export default function QuizLoading() {
  return (
    <div
      className="container-page page-top flex max-w-3xl flex-col gap-6 pb-12"
      role="status"
      aria-label="Loading"
    >
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
