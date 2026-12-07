import { NextResponse } from "next/server";
import { FALLBACK_PRODUCTS, PYTHON_API_URL } from "@/lib/catalog";

export async function POST(request) {
  const body = await request.json();

  try {
    const res = await fetch(`${PYTHON_API_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (res.ok) {
      return NextResponse.json(data, { status: 201 });
    }
    return NextResponse.json(data, { status: res.status });
  } catch {
    // shortcut: local confirmation if Python/MySQL server is not running
    const totalCents = (body.items || []).reduce((sum, item) => {
      const found = FALLBACK_PRODUCTS.find((p) => p.slug === item.product_slug);
      return sum + (found ? found.price_cents * item.quantity : 0);
    }, 0);

    return NextResponse.json(
      {
        order: {
          order_number: `APR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
          status: "confirmed-local",
          total_cents: totalCents,
          customer_name: body.customer_name || "Client",
          telegram_phone: body.telegram_phone || "",
          payment_method: body.payment_method || "COD",
          items_count: (body.items || []).reduce((s, i) => s + i.quantity, 0),
        },
      },
      { status: 201 }
    );
  }
}
