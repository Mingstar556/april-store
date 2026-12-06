import { Suspense } from "react";
import HeroShowcase from "@/components/HeroShowcase";
import EditorialShowcase from "@/components/EditorialShowcase";
import { FALLBACK_PRODUCTS, fetchProductsFromBackend } from "@/lib/catalog";

async function HomeContent() {
  const products = await fetchProductsFromBackend("all");
  const featured = products.filter((p) => p.featured);
  return <EditorialShowcase featuredProducts={featured} />;
}

export default function HomePage() {
  const fallbackFeatured = FALLBACK_PRODUCTS.filter((p) => p.featured);

  return (
    <>
      <HeroShowcase />
      <Suspense
        fallback={<EditorialShowcase featuredProducts={fallbackFeatured} />}
      >
        <HomeContent />
      </Suspense>
    </>
  );
}
