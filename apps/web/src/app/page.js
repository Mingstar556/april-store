import { Suspense } from "react";
import SuitShowcase3D from "@/components/SuitShowcase3D";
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
      <SuitShowcase3D />
      <Suspense
        fallback={<EditorialShowcase featuredProducts={fallbackFeatured} />}
      >
        <HomeContent />
      </Suspense>
    </>
  );
}
