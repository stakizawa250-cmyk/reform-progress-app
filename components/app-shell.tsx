"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAME } from "@/lib/constants";

const nav = [
  { href: "/", label: "ダッシュボード" },
  { href: "/projects", label: "案件一覧" },
  { href: "/projects/new", label: "案件追加" },
  { href: "/forecast", label: "売上見込み" },
  { href: "/settings", label: "設定" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="mx-auto min-h-screen max-w-7xl px-3 pb-24 pt-4 md:px-6 md:pb-6">
      <header className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
        <h1 className="text-xl font-bold">{APP_NAME}</h1>
      </header>

      <nav className="mb-4 hidden gap-2 md:flex">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm ${pathname === item.href ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <main>{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-10 grid grid-cols-5 border-t border-slate-200 bg-white p-2 md:hidden">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-md p-2 text-center text-xs ${pathname === item.href ? "bg-slate-900 text-white" : "text-slate-700"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
