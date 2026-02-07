"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";

import type { OrderStatus } from "@/lib/orderSchema";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/formField";
import { Input } from "@/components/ui/input";
import { Timeline } from "@/components/Timeline";

type TrackMode = "token" | "orderNo";

type TrackResponse = {
  orderNo: string;
  lookupToken: string;
  createdAt: number;
  status: OrderStatus;
  payload: {
    fabricType: string;
    colorPattern: string;
    quantity: number;
    unit: string;
    dueDate: string;
    deliveryMethod: string;
    receiverName: string;
  };
};

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-card">
      <div className="text-base font-semibold text-slate-900">{title}</div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function TrackForm({ initialToken, initialOrderNo }: { initialToken?: string; initialOrderNo?: string }) {
  const [mode, setMode] = React.useState<TrackMode>(initialToken ? "token" : "orderNo");
  const [token, setToken] = React.useState(initialToken ?? "");
  const [orderNo, setOrderNo] = React.useState(initialOrderNo ?? "");
  const [phone, setPhone] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<TrackResponse | null>(null);

  async function submit() {
    setLoading(true);
    setResult(null);
    const toastId = toast.loading("조회 중...");
    try {
      const payload =
        mode === "token"
          ? { lookupToken: token.trim(), phone: phone.trim() }
          : { orderNo: orderNo.trim(), phone: phone.trim() };

      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const msg =
          res.status === 403
            ? "연락처가 일치하지 않습니다."
            : "주문을 찾을 수 없습니다. 접수번호/토큰과 연락처를 확인해 주세요.";
        toast.error(msg, { id: toastId });
        return;
      }

      const data = (await res.json()) as TrackResponse;
      setResult(data);
      toast.success("조회 완료", { id: toastId });
    } catch {
      toast.error("네트워크 오류가 발생했습니다.", { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  const canSubmit = phone.trim().length > 0 && (mode === "token" ? token.trim().length > 0 : orderNo.trim().length > 0);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700">
          주문조회
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">주문 상태 조회</h1>
        <p className="text-sm leading-6 text-slate-600">
          조회 토큰 또는 접수번호로 주문 상태를 확인합니다. 보안을 위해 연락처 확인이 필요합니다.
        </p>
      </header>

      <Card title="조회 정보 입력">
        <div className="space-y-4">
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm">
              <input
                type="radio"
                name="trackMode"
                className="h-4 w-4"
                checked={mode === "token"}
                onChange={() => setMode("token")}
              />
              <span className="font-medium text-slate-900">조회 토큰으로 조회</span>
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm">
              <input
                type="radio"
                name="trackMode"
                className="h-4 w-4"
                checked={mode === "orderNo"}
                onChange={() => setMode("orderNo")}
              />
              <span className="font-medium text-slate-900">접수번호로 조회</span>
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {mode === "token" ? (
              <FormField
                id="lookupToken"
                label="조회 토큰"
                required
                hint="success 화면에서 복사한 토큰을 붙여넣으세요."
              >
                <Input
                  id="lookupToken"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="tok_xxx"
                />
              </FormField>
            ) : (
              <FormField id="orderNo" label="접수번호" required hint="예: ODR-YYYYMMDD-1234">
                <Input
                  id="orderNo"
                  value={orderNo}
                  onChange={(e) => setOrderNo(e.target.value)}
                  placeholder="ODR-20260207-0001"
                />
              </FormField>
            )}

            <FormField id="phone" label="연락처" required hint="접수 시 입력한 연락처와 일치해야 합니다.">
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="예: 010-1234-5678"
                inputMode="tel"
              />
            </FormField>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button onClick={submit} disabled={!canSubmit || loading}>
              {loading ? "조회 중..." : "조회"}
            </Button>
            <Link href="/order" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full">
                주문 접수로 이동
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {result ? (
        <Card title="조회 결과">
          <div className="space-y-5">
            <Timeline status={result.status} />

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <div className="text-xs font-medium text-slate-500">접수번호</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900">{result.orderNo}</div>
                <div className="mt-2 text-xs text-slate-500">
                  접수일시: {new Date(result.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
                <div className="text-xs font-medium text-slate-500">요약</div>
                <div className="mt-1 text-sm text-slate-900">
                  {result.payload.fabricType} / {result.payload.colorPattern}
                </div>
                <div className="mt-2 text-xs text-slate-600">
                  수량: {result.payload.quantity} {result.payload.unit}
                </div>
                <div className="mt-1 text-xs text-slate-600">납기: {result.payload.dueDate}</div>
                <div className="mt-1 text-xs text-slate-600">배송: {result.payload.deliveryMethod}</div>
              </div>
            </div>
          </div>
        </Card>
      ) : null}
    </div>
  );
}

