'use client';

import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { CartItem } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();
  const { product, quantity, size } = item;

  return (
    <div className="flex gap-4 border-b border-border-light pb-6 last:border-0 last:pb-0">
      {/* Product Image */}
      <div className="relative w-24 aspect-[3/4] bg-surface-alt flex-shrink-0">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] tracking-[0.15em] text-muted uppercase mb-1">Premium Sports Wear</p>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.05em] truncate mb-2">{product.name}</h4>
          </div>
          <button
            onClick={() => removeItem(product.id, size)}
            className="p-1 hover:opacity-60 transition-opacity"
            aria-label="Remove item"
          >
            <X className="w-3 h-3" />
          </button>
        </div>

        <p className="text-[11px] text-muted mb-auto">Size: {size}</p>

        <div className="flex items-end justify-between mt-4">
          {/* Quantity controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => updateQuantity(product.id, size, quantity - 1)}
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-[12px] font-medium">{quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, size, quantity + 1)}
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Price */}
          <span className="text-[12px]">
            {formatPrice(product.price * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
