import type { OrderPayload, OrderStatus, TrackPayload } from "@/lib/orderSchema";
import { digitsOnly } from "@/lib/utils";

type OrderRecord = {
  orderNo: string;
  lookupToken: string;
  payload: OrderPayload;
  phoneDigits: string;
  createdAt: number;
};

type Store = {
  byOrderNo: Map<string, OrderRecord>;
  byToken: Map<string, OrderRecord>;
};

function getStore(): Store {
  const g = globalThis as unknown as { __fabricOrderStore?: Store };
  if (!g.__fabricOrderStore) {
    g.__fabricOrderStore = { byOrderNo: new Map(), byToken: new Map() };
  }
  return g.__fabricOrderStore;
}

function pad4(n: number) {
  return String(n).padStart(4, "0");
}

function yyyymmdd(ts: number) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}

function randomToken() {
  return `tok_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 6)}`;
}

function generateOrderNo(now: number, store: Store) {
  const prefix = `ODR-${yyyymmdd(now)}-`;
  for (let i = 0; i < 50; i++) {
    const suffix = pad4(Math.floor(Math.random() * 10000));
    const orderNo = `${prefix}${suffix}`;
    if (!store.byOrderNo.has(orderNo)) return orderNo;
  }
  return `${prefix}${pad4(Date.now() % 10000)}`;
}

function computeStatus(createdAt: number, now: number): OrderStatus {
  const mins = (now - createdAt) / (60 * 1000);
  if (mins < 2) return "received";
  if (mins < 6) return "reviewing";
  if (mins < 12) return "shipping";
  return "completed";
}

export function createMockOrder(payload: OrderPayload) {
  const store = getStore();
  const now = Date.now();
  const orderNo = generateOrderNo(now, store);
  const lookupToken = randomToken();

  const rec: OrderRecord = {
    orderNo,
    lookupToken,
    payload,
    phoneDigits: digitsOnly(payload.phone),
    createdAt: now
  };

  store.byOrderNo.set(orderNo, rec);
  store.byToken.set(lookupToken, rec);

  return { orderNo, lookupToken };
}

export function trackMockOrder(input: TrackPayload) {
  const store = getStore();
  const phoneDigits = digitsOnly(input.phone);
  const rec = input.lookupToken
    ? store.byToken.get(input.lookupToken)
    : input.orderNo
      ? store.byOrderNo.get(input.orderNo)
      : undefined;

  if (!rec) return { ok: false as const, reason: "not_found" as const };
  if (rec.phoneDigits !== phoneDigits) return { ok: false as const, reason: "phone_mismatch" as const };

  const now = Date.now();
  const status = computeStatus(rec.createdAt, now);

  return {
    ok: true as const,
    data: {
      orderNo: rec.orderNo,
      lookupToken: rec.lookupToken,
      createdAt: rec.createdAt,
      status,
      payload: {
        fabricType: rec.payload.fabricType,
        colorPattern: rec.payload.colorPattern,
        quantity: rec.payload.quantity,
        unit: rec.payload.unit,
        dueDate: rec.payload.dueDate,
        deliveryMethod: rec.payload.deliveryMethod,
        receiverName: rec.payload.receiverName
      }
    }
  };
}

