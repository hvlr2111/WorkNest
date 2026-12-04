import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "./login-form";
import { PageLoading } from "@/components/page-loading";

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <LoginGate />
    </Suspense>
  );
}

async function LoginGate() {
  const user = await getCurrentUser();
  if (user) redirect("/resources");

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 py-10 lg:grid-cols-[1fr_0.85fr] lg:py-16">
      <section className="auth-intro hidden space-y-7 lg:block">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
          <span className="size-2 rounded-full bg-emerald-500" />
          Your workspace, in sync
        </div>
        <div className="max-w-xl space-y-4">
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-foreground xl:text-6xl">
            Make room for{" "}
            <span className="text-primary">great work.</span>
          </h1>
          <p className="max-w-lg text-lg leading-8 text-muted-foreground">
            Find the right room, equipment, or vehicle and make it yours in just a few clicks.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <span className="rounded-full border border-border/80 bg-white/65 px-4 py-2">Spaces that fit your day</span>
          <span className="rounded-full border border-border/80 bg-white/65 px-4 py-2">Availability at a glance</span>
        </div>
      </section>
      <LoginForm />
    </main>
  );
}
