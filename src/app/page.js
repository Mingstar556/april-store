import { Suspense } from "react";
import HeroShowcase from "@/components/HeroShowcase";
import EditorialShowcase from "@/components/EditorialShowcase";
import { ProductCardSkeleton } from "@/components/Skeletons";
import { fetchProductsFromBackend } from "@/lib/catalog";

async function HomeContent() {
  const products = await fetchProductsFromBackend("all");
  const featured = products.filter((p) => p.featured);
  return <EditorialShowcase featuredProducts={featured} />;
}

function ShowcaseFallback() {
  return (
    <section className="w-full bg-[#F6F5F1] py-14 sm:py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 pb-6 lg:pb-0">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ProductCardSkeleton key={i} offset={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <Suspense fallback={<ShowcaseFallback />}>
        <HomeContent />
      </Suspense>
    </>
  );
}
