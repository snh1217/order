import { NextResponse } from "next/server";
import { OrderPayloadSchema } from "@/lib/orderSchema";
import { createMockOrder } from "@/lib/mockStore";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = OrderPayloadSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation error", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const created = createMockOrder(parsed.data);
    return NextResponse.json(created);
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }
}

