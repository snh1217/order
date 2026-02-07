"use client";

import type { OrderPayload } from "@/lib/orderSchema";

function Row({ k, v }: { k: string; v?: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <div className="text-xs font-medium text-slate-500">{k}</div>
      <div className="text-right text-sm text-slate-900">{v ?? "-"}</div>
    </div>
  );
}

export function OrderSummaryPanel({ values }: { values: Partial<OrderPayload> }) {
  const options = [
    values.options?.cut ? "재단" : null,
    values.options?.overlock ? "오버로크" : null,
    values.options?.inspection ? "검수" : null
  ].filter(Boolean) as string[];

  const qty =
    typeof values.quantity === "number" && values.unit
      ? `${values.quantity} ${values.unit}`
      : typeof values.quantity === "number"
        ? String(values.quantity)
        : undefined;

  return (
    <aside className="sticky top-6 space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white/85 p-5 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">주문 요약</h2>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
            실시간
          </span>
        </div>
        <div className="mt-4 divide-y divide-slate-100">
          <Row k="원단 종류" v={values.fabricType} />
          <Row k="색상/패턴" v={values.colorPattern} />
          <Row k="규격" v={values.spec || undefined} />
          <Row k="수량" v={qty} />
          <Row k="가공 옵션" v={options.length ? options.join(", ") : undefined} />
          <Row k="납기요청일" v={values.dueDate} />
          <Row k="배송방식" v={values.deliveryMethod} />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white/60 p-5">
        <div className="text-sm font-semibold text-slate-900">데모 안내</div>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          실제 결제/DB 연동 없이 mock API로 동작합니다. 접수 후 생성된 <span className="font-medium">접수번호</span> 또는{" "}
          <span className="font-medium">조회 토큰</span>으로 주문조회 화면에서 상태를 확인할 수 있습니다.
        </p>
      </div>
    </aside>
  );
}

