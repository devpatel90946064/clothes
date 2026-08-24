import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck,
  Truck
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const { 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
    cart, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    discountAmount, 
    totalPrice, 
    freeShippingThreshold, 
    freeShippingProgress, 
    setActiveView 
  } = useShop();

  if (!isCartDrawerOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    setActiveView('checkout');
  };

  const handleViewFullCart = () => {
    setIsCartDrawerOpen(false);
    setActiveView('cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-[#0a0a0a] border-l border-zinc-800 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#c5a059]" />
              <span className="font-display text-base uppercase font-bold text-white tracking-widest">
                Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
              </span>
            </div>
            <button
              id="close-cart-drawer-btn"
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-6 py-3 bg-[#0c0c0c] border-b border-zinc-800">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-zinc-300 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#c5a059]" />
                {subtotal >= freeShippingThreshold ? (
                  <strong className="text-[#c5a059]">You've unlocked Complimentary Express Shipping!</strong>
                ) : (
                  <span>Add <strong>₹{(freeShippingThreshold - subtotal).toLocaleString('en-IN')}</strong> more for Free Shipping</span>
                )}
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">{freeShippingProgress}%</span>
            </div>
            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-800">
              <div 
                className="bg-[#c5a059] h-full rounded-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 mb-4 border border-zinc-800">
                  <ShoppingBag className="w-8 h-8 text-zinc-600" />
                </div>
                <h4 className="text-base font-display font-medium text-white mb-1">
                  Your shopping bag is empty
                </h4>
                <p className="text-xs text-zinc-400 max-w-xs mb-6 font-light">
                  Explore our curated sartorial runway edits and add premium pieces to your wardrobe.
                </p>
                <button
                  id="drawer-empty-shop-btn"
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    setActiveView('shop');
                  }}
                  className="px-6 py-2.5 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id}
                  className="flex gap-4 p-3.5 rounded-lg bg-[#0c0c0c] border border-zinc-800 hover:border-zinc-700 transition-colors"
                >
                  {/* Item Image */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                  />

                  {/* Item Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[#c5a059]">
                          {item.product.brand}
                        </span>
                        <button
                          id={`drawer-remove-${item.id}`}
                          onClick={() => removeFromCart(item.id)}
                          className="text-zinc-500 hover:text-[#ff4e4e] p-1 transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="text-xs font-medium text-white line-clamp-1 mt-0.5">
                        {item.product.name}
                      </h4>
                      <div className="text-[11px] text-zinc-400 flex items-center gap-2 mt-1 font-light">
                        <span>Size: <strong className="text-zinc-200 font-medium">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-zinc-200 font-medium">{item.selectedColor.name}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-800/80">
                      <span className="text-sm font-semibold text-white">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>

                      {/* Qty steppers */}
                      <div className="flex items-center bg-black rounded border border-zinc-800 p-0.5">
                        <button
                          id={`drawer-qty-minus-${item.id}`}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          id={`drawer-qty-plus-${item.id}`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & CTAs */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#0c0c0c] border-t border-zinc-800 space-y-4">
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount Privilege</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-[#c5a059]">
                    {subtotal >= freeShippingThreshold ? 'FREE' : '₹150'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-800">
                  <span>Estimated Total</span>
                  <span className="text-base text-[#c5a059]">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  id="drawer-checkout-btn"
                  onClick={handleProceedToCheckout}
                  className="w-full py-3.5 rounded bg-[#c5a059] text-black font-bold text-[11px] uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="drawer-full-cart-btn"
                  onClick={handleViewFullCart}
                  className="w-full py-2.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] font-bold uppercase tracking-wider border border-zinc-800 transition-colors"
                >
                  View Full Bag & Apply Coupons
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>256-Bit Encrypted Secure Checkout</span>
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};
