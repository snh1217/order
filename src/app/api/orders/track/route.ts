import { NextResponse } from "next/server";
import { TrackPayloadSchema } from "@/lib/orderSchema";
import { trackMockOrder } from "@/lib/mockStore";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = TrackPayloadSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation error", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const res = trackMockOrder(parsed.data);
    if (!res.ok) {
      const status = res.reason === "phone_mismatch" ? 403 : 404;
      return NextResponse.json({ message: "Not found", reason: res.reason }, { status });
    }

    return NextResponse.json(res.data);
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }
}

