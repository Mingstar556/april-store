import { NextResponse } from "next/server";
import { fetchProductsFromBackend } from "@/lib/catalog";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const products = await fetchProductsFromBackend(category);
  return NextResponse.json({ products });
}
