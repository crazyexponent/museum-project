import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function SectionHeading({
  title,
  eyebrow,
  subtitle,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        centered && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold">
          {eyebrow}
        </p>
      ) : null}
      <Tag className="font-serif text-3xl font-medium leading-tight text-ivory sm:text-4xl">
        {title}
      </Tag>
      {subtitle ? (
        <p className="text-base leading-relaxed text-muted">{subtitle}</p>
      ) : null}
    </div>
  );
}
