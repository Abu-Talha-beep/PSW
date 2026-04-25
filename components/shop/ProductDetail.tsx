'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import { ProductCard } from '@/components/shop/ProductCard';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  // Accordion states
  const [openDetails, setOpenDetails] = useState(false);
  const [openShipping, setOpenShipping] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [openReturns, setOpenReturns] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      alert('Please select a size');
      return;
    }
    const size = selectedSize || product.sizes[0] || 'One Size';
    addItem(product, size, 1, undefined);
    openCart();
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 overflow-x-hidden">
      {/* Breadcrumb */}
      <nav className="text-[10px] tracking-[0.1em] uppercase text-muted mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/store" className="hover:text-foreground transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      {/* Product section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Image Gallery - Left Side */}
        <div className="flex gap-3">
          {/* Thumbnails column — fixed 64px wide */}
          {product.images.length > 1 && (
            <div className="flex flex-col gap-2 flex-shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-16 flex-shrink-0 overflow-hidden border ${
                    activeImage === i ? 'border-foreground' : 'border-transparent opacity-50 hover:opacity-80'
                  } transition-all`}
                >
                  <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}

          {/* Main Image — constrained to column, square aspect */}
          <div className="relative w-full aspect-square overflow-hidden bg-surface-alt">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>
        </div>

        {/* Product Info - Right Side */}
        <div className="flex flex-col">
          <p className="text-[11px] tracking-[0.15em] uppercase text-muted mb-2">
            Premium Sports Wear
          </p>
          <h1 className="text-2xl font-light uppercase tracking-[0.05em] text-foreground mb-4">
            {product.name}
          </h1>

          <div className="text-xl text-foreground mb-6">
            {formatPrice(product.price)}
          </div>

          <p className="text-[11px] text-muted mb-8">
            Paga in 3 rate da {formatPrice(product.price / 3)} senza interessi.
          </p>

          {/* Size selector */}
          {product.sizes.length > 0 && (
            <div className="mb-6">
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full p-4 text-[12px] uppercase tracking-[0.1em] border border-border bg-transparent focus:outline-none focus:border-foreground appearance-none cursor-pointer"
                style={{ backgroundImage: 'linear-gradient(45deg, transparent 50%, #000 50%), linear-gradient(135deg, #000 50%, transparent 50%)', backgroundPosition: 'calc(100% - 20px) calc(1em + 2px), calc(100% - 15px) calc(1em + 2px)', backgroundSize: '5px 5px, 5px 5px', backgroundRepeat: 'no-repeat' }}
              >
                <option value="" disabled>Select Size</option>
                {product.sizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="w-full py-4 bg-black text-white text-[12px] font-medium uppercase tracking-[0.15em] hover:bg-neutral-800 transition-colors mb-8 flex items-center justify-between px-6"
          >
            <span>Add to Cart</span>
            <span>{formatPrice(product.price)}</span>
          </button>

          <p className="text-[11px] text-muted mb-10">
            Consegna prevista: 3-5 giorni lavorativi.
          </p>

          {/* Accordions */}
          <div className="border-t border-border">
            {/* Details */}
            <div className="border-b border-border">
              <button
                onClick={() => setOpenDetails(!openDetails)}
                className="w-full py-4 flex items-center justify-between text-[12px] font-medium tracking-[0.1em] uppercase"
              >
                Details
                <span className="text-lg font-light">{openDetails ? '−' : '+'}</span>
              </button>
              {openDetails && (
                <div className="pb-4 text-[12px] text-muted leading-relaxed">
                  <p>{product.description}</p>
                </div>
              )}
            </div>

            {/* Size Guide */}
            <div className="border-b border-border">
              <button className="w-full py-4 flex items-center justify-between text-[12px] font-medium tracking-[0.1em] uppercase">
                Size Guide
              </button>
            </div>

            {/* Shipping */}
            <div className="border-b border-border">
              <button
                onClick={() => setOpenShipping(!openShipping)}
                className="w-full py-4 flex items-center justify-between text-[12px] font-medium tracking-[0.1em] uppercase"
              >
                Shipping
                <span className="text-lg font-light">{openShipping ? '−' : '+'}</span>
              </button>
              {openShipping && (
                <div className="pb-4 text-[12px] text-muted leading-relaxed">
                  UK: 1 - 3 working days.<br />
                  EU: 3 - 5 working days.<br />
                  Free shipping on orders over £50.
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="border-b border-border">
              <button
                onClick={() => setOpenPayment(!openPayment)}
                className="w-full py-4 flex items-center justify-between text-[12px] font-medium tracking-[0.1em] uppercase"
              >
                Payment
                <span className="text-lg font-light">{openPayment ? '−' : '+'}</span>
              </button>
              {openPayment && (
                <div className="pb-4 text-[12px] text-muted leading-relaxed">
                  We accept Visa, Mastercard, PayPal, and Apple Pay. Secure checkout.
                </div>
              )}
            </div>

            {/* Returns */}
            <div className="border-b border-border">
              <button
                onClick={() => setOpenReturns(!openReturns)}
                className="w-full py-4 flex items-center justify-between text-[12px] font-medium tracking-[0.1em] uppercase"
              >
                Returns
                <span className="text-lg font-light">{openReturns ? '−' : '+'}</span>
              </button>
              {openReturns && (
                <div className="pb-4 text-[12px] text-muted leading-relaxed">
                  You have 14 days to request a return after receiving your item.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-16 border-t border-border">
          <h2 className="text-xl sm:text-2xl font-light tracking-[0.1em] text-center uppercase mb-10">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
