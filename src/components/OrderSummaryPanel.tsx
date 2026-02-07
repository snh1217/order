"use client";

import type { OrderPayload } from "@/lib/orderSchema";

function Row({ k, v }: { k: string; v?: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <div className="text-xs font-medium text-slate-500">{k}</div>
      <div className="text-right text-sm font-medium text-slate-900">{v ?? "-"}</div>
    </div>
  );
}

export function OrderSummaryPanel({ values }: { values: Partial<OrderPayload> }) {
  const requiredChecks: Array<{ label: string; ok: boolean }> = [
    { label: "원단 종류", ok: Boolean(values.fabricType) },
    { label: "색상/패턴", ok: Boolean(values.colorPattern && values.colorPattern.trim().length > 0) },
    { label: "수량", ok: typeof values.quantity === "number" && values.quantity > 0 },
    { label: "단위", ok: Boolean(values.unit) },
    { label: "납기요청일", ok: Boolean(values.dueDate) },
    { label: "배송방식", ok: Boolean(values.deliveryMethod) },
    { label: "수령인", ok: Boolean(values.receiverName && values.receiverName.trim().length > 0) },
    { label: "연락처", ok: Boolean(values.phone && values.phone.trim().length > 0) },
    { label: "이메일", ok: Boolean(values.email && values.email.trim().length > 0) },
    { label: "우편번호", ok: Boolean(values.zip && values.zip.trim().length > 0) },
    { label: "주소", ok: Boolean(values.address1 && values.address1.trim().length > 0) },
    { label: "동의", ok: Boolean(values.privacyAgreement) }
  ];
  const completed = requiredChecks.filter((x) => x.ok).length;
  const total = requiredChecks.length;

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
    <aside className="space-y-4">
      <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-5 shadow-card backdrop-blur">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">주문 요약</h2>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
              {completed}/{total}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">실시간</span>
          </div>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500/80"
            style={{ width: `${Math.round((completed / total) * 100)}%` }}
            aria-hidden="true"
          />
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

      <div className="rounded-3xl border border-slate-200/70 bg-white/55 p-5 backdrop-blur">
        <div className="text-sm font-semibold text-slate-900">빠른 안내</div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
          <li>필수 항목을 채우면 접수 버튼이 정상 동작합니다.</li>
          <li>접수 후 생성된 접수번호 또는 조회 토큰으로 상태를 확인합니다.</li>
        </ul>
      </div>
    </aside>
  );
}
