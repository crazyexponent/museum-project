import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/features/auth/LoginForm";
import { isAdmin } from "@/lib/auth";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect(ROUTES.admin);

  return (
    <div className="container-page page-top flex min-h-[70vh] items-center justify-center pb-12">
      <div className="hairline w-full max-w-md rounded-lg bg-surface p-8">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold">
          Staff only
        </p>
        <h1 className="mb-6 mt-3 font-serif text-3xl text-ivory">Admin sign in</h1>
        <LoginForm />
      </div>
    </div>
  );
}
