import { z } from "zod";
import { digitsOnly } from "@/lib/utils";

export const FabricTypes = ["면", "린넨", "폴리", "데님", "기타"] as const;
export const Units = ["m", "yd", "롤"] as const;
export const DeliveryMethods = ["택배", "화물", "방문수령"] as const;

const PhoneSchema = z
  .string()
  .min(8, "연락처를 입력해 주세요.")
  .max(24, "연락처 형식이 올바르지 않습니다.")
  .refine(
    (v) => {
      const d = digitsOnly(v);
      return d.length >= 8 && d.length <= 15;
    },
    { message: "연락처 형식이 올바르지 않습니다." }
  );

const DateStringSchema = z
  .string()
  .min(1, "납기요청일을 선택해 주세요.")
  .refine((v) => !Number.isNaN(Date.parse(v)), { message: "날짜 형식이 올바르지 않습니다." });

export const OrderPayloadSchema = z.object({
  fabricType: z.enum(FabricTypes, { required_error: "원단 종류를 선택해 주세요." }),
  colorPattern: z.string().min(1, "색상/패턴을 입력해 주세요.").max(80, "최대 80자까지 입력할 수 있습니다."),
  spec: z.string().max(120, "최대 120자까지 입력할 수 있습니다.").optional().or(z.literal("")),
  quantity: z.coerce
    .number({ invalid_type_error: "수량은 숫자여야 합니다." })
    .min(0.01, "수량은 0보다 커야 합니다.")
    .max(100000, "수량이 너무 큽니다."),
  unit: z.enum(Units, { required_error: "단위를 선택해 주세요." }),
  options: z.object({
    cut: z.boolean().default(false),
    overlock: z.boolean().default(false),
    inspection: z.boolean().default(false)
  }),
  dueDate: DateStringSchema,
  deliveryMethod: z.enum(DeliveryMethods, { required_error: "배송방식을 선택해 주세요." }),
  receiverName: z.string().min(1, "수령인을 입력해 주세요.").max(40, "최대 40자까지 입력할 수 있습니다."),
  phone: PhoneSchema,
  email: z.string().email("이메일 형식이 올바르지 않습니다.").max(120, "최대 120자까지 입력할 수 있습니다."),
  zip: z.string().min(1, "우편번호를 입력해 주세요.").max(12, "우편번호 형식이 올바르지 않습니다."),
  address1: z.string().min(1, "주소를 입력해 주세요.").max(120, "최대 120자까지 입력할 수 있습니다."),
  address2: z.string().max(120, "최대 120자까지 입력할 수 있습니다.").optional().or(z.literal("")),
  memo: z.string().max(400, "최대 400자까지 입력할 수 있습니다.").optional().or(z.literal("")),
  privacyAgreement: z
    .boolean()
    .refine((v) => v === true, { message: "개인정보 수집/이용에 동의해 주세요." })
});

export type OrderPayload = z.infer<typeof OrderPayloadSchema>;

export const TrackPayloadSchema = z
  .object({
    orderNo: z.string().optional(),
    lookupToken: z.string().optional(),
    phone: PhoneSchema
  })
  .refine((v) => Boolean(v.orderNo) || Boolean(v.lookupToken), {
    message: "접수번호 또는 조회 토큰을 입력해 주세요.",
    path: ["orderNo"]
  });

export type TrackPayload = z.infer<typeof TrackPayloadSchema>;

export type OrderStatus = "received" | "reviewing" | "shipping" | "completed";
