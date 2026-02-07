import type { OrderPayload, TrackPayload } from "@/lib/orderSchema";

// TODO: Replace these stubs with real FileMaker Data API integration.
// This file exists to make future backend migration predictable.

export async function createOrder(_payload: OrderPayload): Promise<{ orderNo: string; lookupToken: string }> {
  throw new Error("Not implemented: connect to FileMaker Data API");
}

export async function trackOrder(
  _payload: TrackPayload
): Promise<
  | { ok: true; data: unknown }
  | { ok: false; reason: "not_found" | "phone_mismatch" | "invalid" }
> {
  throw new Error("Not implemented: connect to FileMaker Data API");
}

