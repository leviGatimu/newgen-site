import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  // Middleware only knows a cookie exists; this confirms it actually resolves.
  if (await getCurrentUser()) redirect("/admin");

  const { next } = await searchParams;

  return (
    <main className="grid min-h-dvh place-items-center bg-navy-950 px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <p className="overline text-gold-400">New Generation Academy</p>
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            Admin sign in
          </h1>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-8">
          <LoginForm next={next} />
        </div>

        <p className="mt-8 text-center text-xs text-white/40">
          Authorised staff only. Sessions expire after 7 days.
        </p>
      </div>
    </main>
  );
}
