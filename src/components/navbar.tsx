import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { ActiveNavLink } from "@/components/active-nav-link";
import { Building2, CircleUserRound, LogOut } from "lucide-react";

export async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="relative z-20 border-b border-white/10 bg-foreground text-background shadow-lg shadow-emerald-950/10">
      <nav className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:min-h-[4.5rem] sm:flex-nowrap sm:px-6 sm:py-0">
        <Link
          href={user ? "/resources" : "/login"}
          className="group flex items-center gap-3 font-semibold tracking-tight"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-emerald-200 ring-1 ring-white/15 transition group-hover:bg-white/15">
            <Building2 className="size-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.19em] text-emerald-200/80">
              Workspace
            </span>
            <span className="block text-sm sm:text-base">Resource Reservations</span>
          </span>
        </Link>

        {user ? (
          <div className="flex flex-wrap items-center justify-end gap-x-1.5 gap-y-2 text-sm sm:gap-x-2">
            <ActiveNavLink href="/resources">
              Resources
            </ActiveNavLink>
            <ActiveNavLink href="/reservations">
              My Reservations
            </ActiveNavLink>
            {user.role === "ADMIN" ? (
              <>
                <ActiveNavLink href="/admin/resources">
                  Admin
                </ActiveNavLink>
                <ActiveNavLink href="/admin/reservations">
                  All Reservations
                </ActiveNavLink>
              </>
            ) : null}
            <span className="hidden items-center gap-2 border-l border-white/15 pl-4 text-sm text-background/80 lg:flex">
              <CircleUserRound className="size-4 text-emerald-200" aria-hidden="true" />
              <span className="max-w-32 truncate">{user.name}</span>
            </span>
            <form action={logoutAction}>
              <Button
                type="submit"
                variant="outline"
                size="sm"
                className="ml-1 border-white/20 bg-white/5 text-background hover:bg-white/15 hover:text-background"
              >
                <LogOut aria-hidden="true" />
                <span>Logout</span>
              </Button>
            </form>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm">
            <Link
              href="/login"
              className="rounded-full px-4 py-2 text-background/85 transition hover:bg-white/10 hover:text-background"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-emerald-200 px-4 py-2 font-semibold text-emerald-950 shadow-sm transition hover:bg-emerald-100"
            >
              Get started
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
