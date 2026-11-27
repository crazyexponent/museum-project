"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutList, Plus, QrCode } from "lucide-react";
import { ROUTES } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const links = [
  { label: "Artifacts", href: ROUTES.admin, icon: LayoutList },
  { label: "New artifact", href: ROUTES.adminNewArtifact, icon: Plus },
  { label: "QR sheet", href: ROUTES.adminQr, icon: QrCode },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="flex gap-2 lg:flex-col">
      {links.map((link) => {
        const Icon = link.icon;
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
              active ? "bg-gold/15 text-gold" : "text-ivory/80 hover:bg-ivory/10",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
