"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function ActiveNavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active =
    href === "/resources"
      ? pathname.startsWith("/resources")
      : pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-3 py-2 text-[0.82rem] transition-colors hover:bg-white/10 hover:text-background ${
        active
          ? "bg-white/15 font-semibold text-background shadow-inner shadow-white/5"
          : "text-background/70"
      }`}
    >
      {children}
    </Link>
  );
}
