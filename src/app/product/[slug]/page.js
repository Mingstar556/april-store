import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { fetchProductBySlug } from "@/lib/catalog";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: "Garment Not Found — April" };
  return {
    title: `${product.name} — April`,
    description: product.subtitle,
  };
}

async function ProductContent({ params }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 pt-36 text-xs uppercase tracking-[0.2em] text-black/45">
          Loading garment...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
