import Link from "next/link";
import { cn } from "@/lib/utils";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-900/5 hover:text-slate-900"
      )}
    >
      {children}
    </Link>
  );
}

export function AppHeader() {
  return (
    <header className="mb-8">
      <div className="rounded-3xl border border-slate-200/70 bg-white/65 px-4 py-4 shadow-sm backdrop-blur md:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <span className="font-mono text-sm font-semibold">ODR</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-slate-900">원단 주문</div>
              <div className="text-xs text-slate-600">Demo · Mock API</div>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <NavLink href="/order">주문 접수</NavLink>
            <NavLink href="/order/track">주문 조회</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

