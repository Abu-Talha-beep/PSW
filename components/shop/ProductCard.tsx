'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  // Fallback for missing secondary image
  const hasSecondaryImage = product.images.length > 1;

  if (compact) {
    return (
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-surface-alt mb-2">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="120px"
          />
        </div>
        <p className="text-[10px] tracking-[0.1em] text-muted uppercase">Premium Sports Wear</p>
        <p className="text-[11px] font-medium text-foreground uppercase truncate mt-0.5">{product.name}</p>
        <p className="text-[11px] text-foreground mt-1">{formatPrice(product.price)}</p>
      </Link>
    );
  }

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative">
        {/* Image Swap Container */}
        <div className={`relative aspect-[3/4] overflow-hidden bg-surface-alt mb-4 ${hasSecondaryImage ? 'product-image-swap' : ''}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover product-img-primary"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {hasSecondaryImage && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              className="object-cover absolute inset-0 product-img-secondary"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          )}
        </div>

        {/* Info */}
        <div className="text-center md:text-left">
          <p className="text-[10px] tracking-[0.1em] text-muted uppercase mb-1">
            Premium Sports Wear
          </p>
          <h3 className="text-[12px] font-medium tracking-[0.05em] text-foreground uppercase mb-2">
            {product.name}
          </h3>

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex flex-wrap justify-center md:justify-start gap-1 mb-2">
              {product.sizes.slice(0, 5).map((size) => (
                <span key={size} className="text-[9px] text-muted uppercase">
                  {size}
                </span>
              ))}
              {product.sizes.length > 5 && (
                <span className="text-[9px] text-muted">+{product.sizes.length - 5}</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-[12px] text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
