import type { Metadata } from "next";
import { LogOut } from "lucide-react";
import AdminNav from "@/features/admin/AdminNav";
import { logoutAction } from "@/features/auth/actions";
import { requireAdminPage } from "@/lib/auth";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Heritage Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdminPage();

  return (
    <div className="container-page page-top pb-12">
      <div className="grid gap-8 lg:grid-cols-[14rem_1fr]">
        <aside className="no-print flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold">
              Staff
            </p>
            <p className="font-serif text-2xl text-ivory">Dashboard</p>
          </div>
          <AdminNav />
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-ivory/10 hover:text-ivory"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </form>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
