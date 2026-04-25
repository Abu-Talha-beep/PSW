import { HeroBannerSlider } from '@/components/sections/HeroBannerSlider';
import { getFeaturedProductsAsync } from '@/lib/data/products';
import { ProductGrid } from '@/components/shop/ProductGrid';
import Link from 'next/link';

export default async function HomePage() {
  const featuredProducts = await getFeaturedProductsAsync();

  return (
    <>
      {/* 1. Hero Banner */}
      <HeroBannerSlider />

      {/* 2. Featured Products */}
      <section className="py-16 md:py-24 max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-border pb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-[0.1em] uppercase text-foreground mb-2">
              Featured Products
            </h2>
            <p className="text-[11px] tracking-[0.15em] uppercase text-muted">
              Handpicked selections for you
            </p>
          </div>
          <Link
            href="/store"
            className="hidden md:inline-flex text-[11px] font-medium tracking-[0.15em] uppercase text-foreground hover:opacity-60 transition-opacity mt-4 md:mt-0"
          >
            View All Shop →
          </Link>
        </div>

        <ProductGrid products={featuredProducts.slice(0, 4)} columns={4} />

        <div className="mt-10 md:hidden flex justify-center">
          <Link
            href="/store"
            className="text-[11px] font-medium tracking-[0.15em] uppercase text-foreground hover:opacity-60 transition-opacity"
          >
            View All Shop →
          </Link>
        </div>
      </section>
    </>
  );
}
