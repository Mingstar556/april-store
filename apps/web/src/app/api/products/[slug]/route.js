import { NextResponse } from "next/server";
import { fetchProductBySlug } from "@/lib/catalog";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ detail: "Garment not found" }, { status: 404 });
  }
  return NextResponse.json({ product });
}
