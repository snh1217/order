"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function SuccessCard({ orderNo, token }: { orderNo?: string; token?: string }) {
  const canShow = Boolean(orderNo) && Boolean(token);

  async function copy(text: string, okMsg: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(okMsg);
    } catch {
      toast.error("복사에 실패했습니다. 브라우저 권한을 확인해 주세요.");
    }
  }

  const trackUrl = React.useMemo(() => {
    if (!token) return undefined;
    if (typeof window === "undefined") return undefined;
    return `${window.location.origin}/order/track?token=${encodeURIComponent(token)}`;
  }, [token]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M16.704 5.29a1 1 0 0 1 .006 1.415l-7.25 7.31a1 1 0 0 1-1.43-.007L3.29 9.272a1 1 0 1 1 1.42-1.41l3.02 3.043 6.54-6.6a1 1 0 0 1 1.414-.015Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">주문 접수 완료</h1>
            <p className="mt-1 text-sm leading-6 text-slate-600">접수번호/조회 토큰으로 상태를 조회할 수 있습니다.</p>
          </div>
        </div>
      </header>

      <section className="animate-fade-up rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-card backdrop-blur">
        {!canShow ? (
          <div className="text-sm text-slate-600">
            접수 정보가 없습니다. <Link className="underline" href="/order">주문 화면</Link>에서 다시 접수해 주세요.
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/70 bg-white/60 p-5">
                <div className="text-xs font-medium text-slate-500">접수번호</div>
                <div className="mt-2 font-mono text-lg font-semibold text-slate-900">{orderNo}</div>
                <div className="mt-3">
                  <Button variant="secondary" onClick={() => copy(orderNo!, "접수번호를 복사했습니다.")}>
                    접수번호 복사
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/70 bg-white/60 p-5">
                <div className="text-xs font-medium text-slate-500">조회 토큰</div>
                <div className="mt-2 font-mono text-sm font-semibold text-slate-900 break-all">{token}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => copy(token!, "조회 토큰을 복사했습니다.")}>
                    토큰 복사
                  </Button>
                  {trackUrl ? (
                    <Button variant="secondary" onClick={() => copy(trackUrl, "주문조회 링크를 복사했습니다.")}>
                      주문조회 링크 복사
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Link href="/order/track" className="w-full sm:w-auto">
                <Button className="w-full">주문 조회로 이동</Button>
              </Link>
              <Link href="/order" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full">
                  새 주문 접수
                </Button>
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
