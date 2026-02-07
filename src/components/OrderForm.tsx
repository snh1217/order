"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  DeliveryMethods,
  FabricTypes,
  OrderPayload,
  OrderPayloadSchema,
  Units
} from "@/lib/orderSchema";
import { OrderSummaryPanel } from "@/components/OrderSummaryPanel";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/formField";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/85 p-6 shadow-card">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          {desc ? <p className="mt-1 text-sm text-slate-600">{desc}</p> : null}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function todayYmd() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function OrderForm() {
  const router = useRouter();

  const form = useForm<OrderPayload>({
    resolver: zodResolver(OrderPayloadSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      fabricType: "면",
      colorPattern: "",
      spec: "",
      quantity: 1,
      unit: "m",
      options: { cut: false, overlock: false, inspection: false },
      dueDate: "",
      deliveryMethod: "택배",
      receiverName: "",
      phone: "",
      email: "",
      zip: "",
      address1: "",
      address2: "",
      memo: "",
      privacyAgreement: false
    }
  });

  const values = form.watch();

  async function onSubmit(payload: OrderPayload) {
    const toastId = toast.loading("주문을 접수하는 중입니다...");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        toast.error("접수에 실패했습니다. 입력값을 다시 확인해 주세요.", { id: toastId });
        return;
      }
      const data = (await res.json()) as { orderNo: string; lookupToken: string };
      toast.success("접수가 완료되었습니다.", { id: toastId });
      const sp = new URLSearchParams({ orderNo: data.orderNo, token: data.lookupToken });
      router.push(`/order/success?${sp.toString()}`);
    } catch {
      toast.error("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.", { id: toastId });
    }
  }

  const e = form.formState.errors;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
      <form
        className="space-y-6"
        onSubmit={form.handleSubmit(onSubmit)}
        aria-label="원단 주문 입력 폼"
      >
        <header className="flex flex-col gap-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700">
            Demo · Mock API
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">원단 주문</h1>
          <p className="text-sm leading-6 text-slate-600">
            필수 항목을 입력하고 접수하세요. 제출 후 접수번호로 주문조회가 가능합니다.
          </p>
        </header>

        <Card title="원단 정보" desc="요청하시는 원단과 가공 옵션을 입력하세요.">
          <div className="grid gap-5 md:grid-cols-2">
            <FormField id="fabricType" label="원단 종류" required error={e.fabricType?.message}>
              <Select id="fabricType" aria-invalid={Boolean(e.fabricType)} {...form.register("fabricType")}>
                {FabricTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField
              id="dueDate"
              label="납기요청일"
              required
              error={e.dueDate?.message}
              hint="가능한 날짜를 선택해 주세요."
            >
              <Input
                id="dueDate"
                type="date"
                min={todayYmd()}
                aria-invalid={Boolean(e.dueDate)}
                aria-describedby="dueDate-hint dueDate-error"
                {...form.register("dueDate")}
              />
            </FormField>

            <div className="md:col-span-2">
              <FormField
                id="colorPattern"
                label="색상/패턴"
                required
                error={e.colorPattern?.message}
                hint="예: 네이비 솔리드, 스트라이프(2mm)"
              >
                <Input
                  id="colorPattern"
                  placeholder="색상/패턴을 입력"
                  aria-invalid={Boolean(e.colorPattern)}
                  aria-describedby="colorPattern-hint colorPattern-error"
                  {...form.register("colorPattern")}
                />
              </FormField>
            </div>

            <div className="md:col-span-2">
              <FormField id="spec" label="규격 (폭/중량 등)" error={e.spec?.message} hint="예: 150cm / 200gsm">
                <Input
                  id="spec"
                  placeholder="규격을 입력 (선택)"
                  aria-invalid={Boolean(e.spec)}
                  aria-describedby="spec-hint spec-error"
                  {...form.register("spec")}
                />
              </FormField>
            </div>

            <FormField id="quantity" label="수량" required error={e.quantity?.message}>
              <Input
                id="quantity"
                type="number"
                inputMode="decimal"
                step="0.01"
                placeholder="0.00"
                aria-invalid={Boolean(e.quantity)}
                aria-describedby="quantity-hint quantity-error"
                {...form.register("quantity")}
              />
            </FormField>

            <FormField id="unit" label="단위" required error={e.unit?.message}>
              <Select id="unit" aria-invalid={Boolean(e.unit)} aria-describedby="unit-hint unit-error" {...form.register("unit")}>
                {Units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </Select>
            </FormField>

            <div className="md:col-span-2">
              <FormField id="options" label="가공 옵션" error={undefined} hint="필요한 작업을 선택해 주세요.">
                <div className="grid gap-2 sm:grid-cols-3">
                  <Checkbox id="opt-cut" label="재단" {...form.register("options.cut")} />
                  <Checkbox id="opt-overlock" label="오버로크" {...form.register("options.overlock")} />
                  <Checkbox id="opt-inspection" label="검수" {...form.register("options.inspection")} />
                </div>
              </FormField>
            </div>
          </div>
        </Card>

        <Card title="배송 및 수령" desc="배송방식과 수령인 정보를 입력하세요.">
          <div className="grid gap-5 md:grid-cols-2">
            <FormField id="deliveryMethod" label="배송방식" required error={e.deliveryMethod?.message}>
              <Select
                id="deliveryMethod"
                aria-invalid={Boolean(e.deliveryMethod)}
                aria-describedby="deliveryMethod-hint deliveryMethod-error"
                {...form.register("deliveryMethod")}
              >
                {DeliveryMethods.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField id="receiverName" label="수령인" required error={e.receiverName?.message}>
              <Input
                id="receiverName"
                placeholder="수령인 이름"
                aria-invalid={Boolean(e.receiverName)}
                aria-describedby="receiverName-hint receiverName-error"
                {...form.register("receiverName")}
              />
            </FormField>

            <FormField
              id="phone"
              label="연락처"
              required
              error={e.phone?.message}
              hint="숫자/하이픈 포함 입력 가능"
            >
              <Input
                id="phone"
                placeholder="예: 010-1234-5678"
                inputMode="tel"
                aria-invalid={Boolean(e.phone)}
                aria-describedby="phone-hint phone-error"
                {...form.register("phone")}
              />
            </FormField>

            <FormField id="email" label="이메일" required error={e.email?.message}>
              <Input
                id="email"
                placeholder="example@company.com"
                inputMode="email"
                aria-invalid={Boolean(e.email)}
                aria-describedby="email-hint email-error"
                {...form.register("email")}
              />
            </FormField>
          </div>
        </Card>

        <Card title="주소" desc="배송을 위한 주소 정보를 입력하세요.">
          <div className="grid gap-5 md:grid-cols-2">
            <FormField id="zip" label="우편번호" required error={e.zip?.message}>
              <Input
                id="zip"
                placeholder="우편번호"
                aria-invalid={Boolean(e.zip)}
                aria-describedby="zip-hint zip-error"
                {...form.register("zip")}
              />
            </FormField>
            <div className="hidden md:block" />

            <div className="md:col-span-2">
              <FormField id="address1" label="주소" required error={e.address1?.message}>
                <Input
                  id="address1"
                  placeholder="기본 주소"
                  aria-invalid={Boolean(e.address1)}
                  aria-describedby="address1-hint address1-error"
                  {...form.register("address1")}
                />
              </FormField>
            </div>

            <div className="md:col-span-2">
              <FormField id="address2" label="상세주소" error={e.address2?.message}>
                <Input
                  id="address2"
                  placeholder="상세 주소 (선택)"
                  aria-invalid={Boolean(e.address2)}
                  aria-describedby="address2-hint address2-error"
                  {...form.register("address2")}
                />
              </FormField>
            </div>
          </div>
        </Card>

        <Card title="요청사항" desc="특이사항이 있다면 남겨주세요.">
          <FormField id="memo" label="요청사항" error={e.memo?.message} hint="최대 400자">
            <Textarea
              id="memo"
              placeholder="예: 샘플 동봉 요청, 포장 방식 등"
              aria-invalid={Boolean(e.memo)}
              aria-describedby="memo-hint memo-error"
              {...form.register("memo")}
            />
          </FormField>
        </Card>

        <section className="rounded-2xl border border-slate-200 bg-white/70 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">개인정보 수집/이용 동의</div>
              <p className="text-sm leading-6 text-slate-600">
                주문 처리 및 연락을 위해 개인정보(수령인/연락처/이메일/주소)를 수집합니다.
              </p>
            </div>

            <div className="md:min-w-[280px]">
              <div className="flex items-center gap-3">
                <input
                  id="privacyAgreement"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900/20"
                  aria-invalid={Boolean(e.privacyAgreement)}
                  {...form.register("privacyAgreement")}
                />
                <label htmlFor="privacyAgreement" className="text-sm font-medium text-slate-900">
                  동의합니다 (필수)
                </label>
              </div>
              {e.privacyAgreement?.message ? (
                <p className="mt-2 text-xs font-medium text-rose-600">{e.privacyAgreement.message}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button
              type="submit"
              className="h-11 sm:min-w-[220px]"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "접수 중..." : "주문 접수"}
            </Button>
          </div>
        </section>
      </form>

      <div className="hidden lg:block">
        <OrderSummaryPanel values={values} />
      </div>
    </div>
  );
}
