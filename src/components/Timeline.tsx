"use client";

import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/orderSchema";

const steps: Array<{ key: OrderStatus; label: string; desc: string }> = [
  { key: "received", label: "접수", desc: "주문이 접수되었습니다." },
  { key: "reviewing", label: "확인중", desc: "사양/납기 확인 중입니다." },
  { key: "shipping", label: "출고", desc: "출고 준비 또는 배송 중입니다." },
  { key: "completed", label: "완료", desc: "처리가 완료되었습니다." }
];

function rank(s: OrderStatus) {
  return steps.findIndex((x) => x.key === s);
}

export function Timeline({ status }: { status: OrderStatus }) {
  const r = rank(status);
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {steps.map((s, i) => {
        const done = i <= r;
        return (
          <div
            key={s.key}
            className={cn(
              "rounded-3xl border p-4",
              done ? "border-slate-200/70 bg-white/70 shadow-sm" : "border-slate-200/70 bg-white/45"
            )}
          >
            <div className="flex items-center justify-between">
              <div className={cn("text-sm font-semibold", done ? "text-slate-900" : "text-slate-500")}>{s.label}</div>
              <div
                className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  done ? "bg-emerald-500" : "bg-slate-300"
                )}
                aria-hidden="true"
              />
            </div>
            <div className={cn("mt-2 text-xs leading-5", done ? "text-slate-600" : "text-slate-500")}>{s.desc}</div>
          </div>
        );
      })}
    </div>
  );
}
