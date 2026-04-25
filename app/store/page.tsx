import { Metadata } from 'next';
export const dynamic = 'force-dynamic';
import { getAllProductsAsync } from '@/lib/data/products';
import { getShopCategoriesAsync } from '@/lib/data/categories';
import { ProductGrid } from '@/components/shop/ProductGrid';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shop All Products',
  description: 'Browse our complete range of activewear, leisurewear, and sporting equipment.',
};

export default async function StorePage() {
  // Show all products
  const storeProducts = await getAllProductsAsync();
  const categories = await getShopCategoriesAsync();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-[10px] tracking-[0.1em] uppercase text-muted mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">Shop</span>
      </nav>

      {/* Header */}
      <div className="mb-10 flex flex-col items-center text-center">
        <h1 className="text-3xl sm:text-4xl font-light tracking-[0.1em] text-foreground uppercase mb-4">
          Shop All
        </h1>
        <p className="text-[11px] tracking-[0.15em] uppercase text-muted">
          {storeProducts.length} items
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        <Link
          href="/store"
          className="text-[11px] font-medium tracking-[0.15em] uppercase text-foreground nav-link-underline"
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={cat.href}
            className="text-[11px] tracking-[0.15em] uppercase text-muted hover:text-foreground transition-colors"
          >
            {cat.label}
          </Link>
        ))}
      </div>

      {/* Product Grid */}
      <ProductGrid products={storeProducts} />
    </div>
  );
}
