import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export default function GlassPanel({
  children,
  className,
  as: Tag = "div",
}: GlassPanelProps) {
  return <Tag className={cn("glass rounded-lg", className)}>{children}</Tag>;
}
