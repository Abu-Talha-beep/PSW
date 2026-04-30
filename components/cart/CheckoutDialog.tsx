'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, MessageCircle } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';

interface CheckoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BillingDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

const WHATSAPP_NUMBER = '+923438497877';

export function CheckoutDialog({ isOpen, onClose }: CheckoutDialogProps) {
  const { items, subtotal, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [billing, setBilling] = useState<BillingDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build WhatsApp message
    const message = buildWhatsAppMessage(items, subtotal(), billing);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodedMessage}`;

    // Clear cart and redirect
    clearCart();
    window.open(whatsappUrl, '_blank');
    onClose();
    setIsSubmitting(false);
  };

  const handleInputChange = (field: keyof BillingDetails, value: string) => {
    setBilling((prev) => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60]"
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg shadow-xl">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-white z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-[14px] font-medium tracking-[0.1em] uppercase">
                      Complete Your Order
                    </h2>
                    <p className="text-[11px] text-muted">via WhatsApp</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-surface-alt rounded-full transition-colors"
                  aria-label="Close checkout"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Order Summary */}
                <div className="bg-surface-alt rounded-lg p-4">
                  <h3 className="text-[12px] font-medium tracking-[0.1em] uppercase mb-3">
                    Order Summary ({items.length} items)
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {items.map((item) => (
                      <div
                        key={`${item.product.id}-${item.size}`}
                        className="flex justify-between text-[11px]"
                      >
                        <span className="truncate flex-1">
                          {item.product.name} (Size: {item.size}) x{item.quantity}
                        </span>
                        <span className="font-medium ml-2">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border mt-3 pt-3 flex justify-between">
                    <span className="text-[12px] font-medium">Total</span>
                    <span className="text-[14px] font-medium">
                      {formatPrice(subtotal())}
                    </span>
                  </div>
                </div>

                {/* Billing Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-[12px] font-medium tracking-[0.1em] uppercase">
                    Billing Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={billing.fullName}
                        onChange={(e) =>
                          handleInputChange('fullName', e.target.value)
                        }
                        className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={billing.phone}
                        onChange={(e) =>
                          handleInputChange('phone', e.target.value)
                        }
                        className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors"
                        placeholder="+92 343 849 7877"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={billing.email}
                      onChange={(e) =>
                        handleInputChange('email', e.target.value)
                      }
                      className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={billing.address}
                      onChange={(e) =>
                        handleInputChange('address', e.target.value)
                      }
                      className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors"
                      placeholder="123 Main Street, Apartment 4B"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={billing.city}
                        onChange={(e) =>
                          handleInputChange('city', e.target.value)
                        }
                        className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors"
                        placeholder="Lahore"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={billing.postalCode}
                        onChange={(e) =>
                          handleInputChange('postalCode', e.target.value)
                        }
                        className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors"
                        placeholder="54000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-medium uppercase tracking-[0.05em] block mb-2">
                      Order Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={billing.notes}
                      onChange={(e) =>
                        handleInputChange('notes', e.target.value)
                      }
                      className="w-full px-4 py-3 bg-white border border-border rounded-lg text-[12px] focus:border-black focus:outline-none transition-colors resize-none"
                      placeholder="Any special instructions for your order..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-green-600 hover:bg-green-700 text-white text-[12px] font-medium tracking-[0.15em] uppercase rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-4 h-4" />
                        Send Order via WhatsApp
                      </>
                    )}
                  </button>

                  <p className="text-[10px] text-muted text-center">
                    By clicking above, you will be redirected to WhatsApp to
                    complete your order with our team.
                  </p>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function buildWhatsAppMessage(
  items: Array<{
    product: { name: string; price: number };
    quantity: number;
    size: string;
  }>,
  total: number,
  billing: BillingDetails
): string {
  const itemsList = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.product.name}\n   Size: ${
          item.size
        } | Qty: ${item.quantity} | Price: Rs ${item.product.price.toLocaleString()}`
    )
    .join('\n\n');

  return `🛒 *NEW ORDER - Premium Sports Wear*

📦 *Order Details:*
${itemsList}

💰 *Total: Rs ${total.toLocaleString()}*

━━━━━━━━━━━━━━━

👤 *Billing Information:*
Name: ${billing.fullName}
Phone: ${billing.phone}
Email: ${billing.email}

📍 *Shipping Address:*
${billing.address}
${billing.city}, ${billing.postalCode}

${billing.notes ? `📝 *Notes:*\n${billing.notes}` : ''}

━━━━━━━━━━━━━━━

Please confirm my order. Thank you!`;
}
