import { Suspense } from "react";
import CollectionsClient from "@/components/CollectionsClient";
import { FALLBACK_PRODUCTS, fetchProductsFromBackend } from "@/lib/catalog";

export const metadata = {
  title: "Collections — April",
  description:
    "Browse April suits, tuxedos, business suits, silk ties, and leather loafers.",
};

async function CollectionsContent({ searchParams }) {
  const resolved = await searchParams;
  const initialCategory = resolved?.category || "all";
  const products = await fetchProductsFromBackend("all");

  return (
    <CollectionsClient
      initialProducts={products}
      initialCategory={initialCategory}
    />
  );
}

export default function CollectionsPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <CollectionsClient
          initialProducts={FALLBACK_PRODUCTS}
          initialCategory="all"
        />
      }
    >
      <CollectionsContent searchParams={searchParams} />
    </Suspense>
  );
}
