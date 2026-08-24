import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  Tag, 
  ShieldCheck, 
  Truck, 
  Sparkles,
  Check
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { OFFERS } from '../data/offers';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    subtotal, 
    discountAmount, 
    deliveryFee, 
    taxAmount, 
    totalPrice, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon, 
    freeShippingThreshold, 
    freeShippingProgress, 
    setActiveView 
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError(null);
      setCouponInput('');
    }
  };

  const handleQuickApplyCoupon = (code: string) => {
    const res = applyCoupon(code);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError(null);
    }
  };

  if (cart.length === 0) {
    return (
      <div id="cart-page-empty" className="py-20 max-w-4xl mx-auto px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-[#c5a059]" />
        </div>
        <h1 className="text-3xl font-display font-light text-white mb-3">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-zinc-400 text-sm max-w-md mx-auto mb-8 font-light">
          You have not added any pieces to your wardrobe yet. Explore our latest luxury menswear drops and signature essentials.
        </p>
        <button
          id="cart-empty-shop-now-btn"
          onClick={() => setActiveView('shop')}
          className="px-8 py-4 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <span>Explore Menswear Collection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div id="cart-page" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-zinc-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
            <button onClick={() => setActiveView('home')} className="hover:text-white">Home</button>
            <span>/</span>
            <span className="text-[#c5a059]">Shopping Bag</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
            Review Your Shopping Bag
          </h1>
        </div>

        <button
          id="cart-continue-shopping-btn"
          onClick={() => setActiveView('shop')}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c5a059] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>CONTINUE SHOPPING</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Cart Items List (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Free Shipping Alert Bar */}
          <div className="p-4 rounded-xl bg-[#0c0c0c] border border-zinc-800">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-zinc-300 flex items-center gap-1.5 font-medium">
                <Truck className="w-4 h-4 text-[#c5a059]" />
                {subtotal >= freeShippingThreshold ? (
                  <strong className="text-[#c5a059]">Complimentary Express Atelier Shipping Unlocked!</strong>
                ) : (
                  <span>Add ₹{(freeShippingThreshold - subtotal).toLocaleString('en-IN')} more to unlock Free Priority Shipping</span>
                )}
              </span>
              <span className="text-xs text-zinc-400 font-mono">{freeShippingProgress}%</span>
            </div>
            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-zinc-800">
              <div 
                className="bg-[#c5a059] h-full rounded-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items Map */}
          {cart.map((item) => (
            <div 
              key={item.id}
              id={`cart-item-${item.id}`}
              className="p-4 sm:p-6 rounded-xl bg-[#0c0c0c] border border-zinc-800 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between hover:border-zinc-700 transition-colors"
            >
              <div className="flex gap-4 items-center">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 sm:w-24 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                />
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#c5a059]">
                    {item.product.brand}
                  </span>
                  <h3 className="text-sm sm:text-base font-medium text-white mt-0.5">
                    {item.product.name}
                  </h3>
                  <div className="text-xs text-zinc-400 flex items-center gap-3 mt-1.5 font-light">
                    <span>Size: <strong className="text-zinc-200 font-medium">{item.selectedSize}</strong></span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      Color: <strong className="text-zinc-200 font-medium">{item.selectedColor.name}</strong>
                      <span 
                        className="w-2.5 h-2.5 rounded-full inline-block border border-white/20 ml-0.5" 
                        style={{ backgroundColor: item.selectedColor.hex }} 
                      />
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white sm:hidden">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Quantity Stepper & Price Column */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8 pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                
                {/* Quantity */}
                <div className="flex items-center bg-black rounded border border-zinc-800 p-1">
                  <button
                    id={`cart-page-minus-${item.id}`}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-white">
                    {item.quantity}
                  </span>
                  <button
                    id={`cart-page-plus-${item.id}`}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Price */}
                <div className="hidden sm:block text-right">
                  <div className="text-base font-semibold text-white">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    (₹{item.product.price.toLocaleString('en-IN')} / item)
                  </div>
                </div>

                {/* Delete button */}
                <button
                  id={`cart-page-remove-${item.id}`}
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-zinc-500 hover:text-[#ff4e4e] rounded hover:bg-zinc-900 transition-colors cursor-pointer"
                  aria-label="Remove item from bag"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}

          {/* Quick Apply Available Offers */}
          <div className="p-5 rounded-xl bg-[#0c0c0c] border border-zinc-800">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#c5a059] mb-3 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" /> Recommended Privilege Vouchers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {OFFERS.map((off) => (
                <div
                  key={off.id}
                  className="p-3 rounded bg-black border border-zinc-800 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-mono font-bold text-[#c5a059]">{off.code}</span>
                    <p className="text-[11px] text-zinc-400 font-light">{off.title}</p>
                  </div>
                  <button
                    id={`quick-coupon-btn-${off.code}`}
                    onClick={() => handleQuickApplyCoupon(off.code)}
                    className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-white font-bold text-[11px] transition-colors cursor-pointer border border-zinc-700"
                  >
                    Apply
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Order Summary Card (4 Cols) */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-[#0c0c0c] rounded-xl p-6 border border-zinc-800 space-y-6">
            
            <h2 className="font-display text-base font-bold uppercase tracking-widest text-white pb-4 border-b border-zinc-800">
              Order Summary
            </h2>

            {/* Coupon input form */}
            <div>
              <form onSubmit={handleApply} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Privilege Code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="flex-1 px-3 py-2 rounded bg-black border border-zinc-800 text-xs text-white placeholder-zinc-500 font-mono uppercase focus:outline-none focus:border-[#c5a059]"
                />
                <button
                  type="submit"
                  id="cart-apply-coupon-btn"
                  className="px-4 py-2 rounded bg-[#c5a059] text-black text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {couponError && (
                <p className="mt-2 text-xs text-[#ff4e4e]">{couponError}</p>
              )}
              {appliedCoupon && (
                <div className="mt-2 p-2.5 rounded bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-between text-xs text-[#c5a059]">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                    <span><strong>{appliedCoupon.code}</strong> applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-zinc-400 hover:text-white underline text-[11px] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-3 text-xs text-zinc-300 pt-2 border-t border-zinc-800/80">
              <div className="flex justify-between">
                <span className="font-light text-zinc-400">Subtotal</span>
                <span className="text-white font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Privilege Discount</span>
                  <span className="font-medium">-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="font-light text-zinc-400">Estimated Delivery Fee</span>
                <span className="text-[#c5a059] font-medium">
                  {deliveryFee === 0 ? 'COMPLIMENTARY' : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-light text-zinc-400">Estimated Luxury GST (5%)</span>
                <span className="text-white font-medium">₹{taxAmount.toLocaleString('en-IN')}</span>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex justify-between items-baseline text-white">
                <span className="text-sm font-semibold uppercase tracking-wider">Total Amount</span>
                <span className="text-2xl font-light text-[#c5a059]">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <button
                id="cart-proceed-checkout-btn"
                onClick={() => setActiveView('checkout')}
                className="w-full py-4 rounded bg-[#c5a059] text-black font-bold text-[11px] uppercase tracking-widest shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="cart-secondary-continue-btn"
                onClick={() => setActiveView('shop')}
                className="w-full py-3 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] font-bold uppercase tracking-wider border border-zinc-800 transition-colors cursor-pointer"
              >
                CONTINUE SHOPPING
              </button>
            </div>

            {/* Trust assurances */}
            <div className="pt-4 border-t border-zinc-800/80 space-y-2 text-[11px] text-zinc-400 font-light">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>100% Certified Authentic Menswear</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Dispatched in Discreet Luxury Gift Packaging</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
