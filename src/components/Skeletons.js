export function ProductCardSkeleton({ offset = false }) {
  return (
    <div
      className={`min-w-0 flex flex-col justify-between rounded-2xl sm:rounded-[28px] border border-black/8 bg-white p-2.5 sm:p-5 shadow-editorial ${
        offset ? "translate-y-5 sm:translate-y-7 lg:translate-y-0" : ""
      }`}
    >
      <div>
        <div className="aspect-[3/4] w-full rounded-xl sm:rounded-[20px] skeleton" />
        <div className="mt-2.5 sm:mt-5 px-0.5 sm:px-1 space-y-2">
          <div className="h-4 sm:h-5 w-3/4 rounded-full skeleton" />
          <div className="h-3 sm:h-4 w-1/3 rounded-full skeleton" />
        </div>
      </div>
      <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-black/8 flex items-center justify-between gap-2 px-0.5 sm:px-1">
        <div className="hidden sm:block h-3 w-16 rounded-full skeleton" />
        <div className="h-9 sm:h-9 w-full sm:w-20 rounded-full skeleton" />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <section className="min-h-[100svh] w-full bg-[#EFECE6] pt-20 pb-8 lg:pt-28 lg:pb-16 px-4 sm:px-8 flex items-center">
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
        <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-center lg:items-start gap-3">
          <div className="h-3 w-28 rounded-full skeleton" />
          <div className="h-8 sm:h-12 w-56 sm:w-72 rounded-2xl skeleton" />
          <div className="h-4 w-64 rounded-full skeleton" />
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
          <div className="w-[210px] sm:w-[320px] lg:w-[420px] aspect-[3/4] rounded-[22px] lg:rounded-[28px] skeleton" />
        </div>

        <div className="lg:col-span-3 order-3 flex flex-col items-center gap-4">
          <div className="grid grid-cols-4 lg:grid-cols-2 gap-2.5 w-full max-w-[260px]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-square rounded-xl lg:rounded-2xl skeleton" />
            ))}
          </div>
          <div className="w-full max-w-[260px] pt-3 border-t border-black/10 space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-3 w-12 rounded-full skeleton" />
              <div className="h-7 w-24 rounded-full skeleton" />
            </div>
            <div className="h-11 w-full rounded-full skeleton" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeSkeleton() {
  return (
    <div>
      <HeroSkeleton />
      <section className="w-full bg-[#F6F5F1] py-14 sm:py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 sm:mb-12 flex flex-col items-center text-center sm:items-start sm:text-left gap-3">
            <div className="h-3 w-28 rounded-full skeleton" />
            <div className="h-8 w-64 rounded-2xl skeleton" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 pb-6 lg:pb-0">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ProductCardSkeleton key={i} offset={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function CollectionsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-24 sm:pt-32 pb-16">
      <div className="max-w-2xl space-y-3">
        <div className="h-3 w-28 rounded-full skeleton" />
        <div className="h-10 sm:h-14 w-64 rounded-2xl skeleton" />
        <div className="h-4 w-80 max-w-full rounded-full skeleton" />
      </div>
      <div className="mt-6 sm:mt-10 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-9 w-24 rounded-full skeleton" />
        ))}
      </div>
      <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 pb-6 lg:pb-0">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ProductCardSkeleton key={i} offset={i % 2 === 1} />
        ))}
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#F6F5F1] pt-24 sm:pt-28 pb-20 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="h-4 w-36 rounded-full skeleton mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 rounded-[36px] border border-black/8 bg-white p-4">
            <div className="aspect-[3/4] rounded-[26px] skeleton" />
          </div>
          <div className="lg:col-span-6 rounded-[36px] border border-black/8 bg-white p-7 sm:p-10 space-y-5">
            <div className="h-3 w-24 rounded-full skeleton" />
            <div className="h-10 w-3/4 rounded-2xl skeleton" />
            <div className="h-7 w-28 rounded-full skeleton" />
            <div className="h-20 w-full rounded-2xl skeleton" />
            <div className="h-12 w-full rounded-full skeleton" />
          </div>
        </div>
      </div>
    </div>
  );
}
