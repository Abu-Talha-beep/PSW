'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { CartItemRow } from './CartItem';
import { CheckoutDialog } from './CheckoutDialog';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal } = useCartStore();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-y-0 right-0 w-full sm:w-[400px] bg-white z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="text-[13px] font-medium tracking-[0.15em] uppercase">
                Summary ( {items.length} )
              </h2>
              <button
                onClick={closeCart}
                className="p-1 hover:opacity-60 transition-opacity"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Content */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <h3 className="text-[13px] font-medium uppercase tracking-[0.1em] text-muted mb-4">
                    Il tuo carrello è vuoto
                  </h3>
                  <button
                    onClick={closeCart}
                    className="px-8 py-3 bg-black text-white text-[11px] font-medium uppercase tracking-[0.15em] hover:bg-neutral-800 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="p-6 space-y-6">
                  {/* Cart Items */}
                  {items.map((item) => (
                    <CartItemRow
                      key={`${item.product.id}-${item.size}`}
                      item={item}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 bg-surface-alt">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[12px] font-medium tracking-[0.1em] uppercase">Total</span>
                  <span className="text-[14px]">{formatPrice(subtotal())}</span>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full py-4 bg-black text-white text-[11px] font-medium tracking-[0.15em] uppercase hover:bg-neutral-800 transition-colors text-center"
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>

          {/* Checkout Dialog */}
          <CheckoutDialog
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
          />
        </>
      )}
    </AnimatePresence>
  );
}
