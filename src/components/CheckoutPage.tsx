import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  Lock, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  MapPin
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ShippingAddress } from '../types';
import confetti from 'canvas-confetti';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    subtotal, 
    discountAmount, 
    deliveryFee, 
    taxAmount, 
    totalPrice, 
    placeOrder, 
    setActiveView 
  } = useShop();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: 'Devendra Sharma',
    phone: '+91 98765 43210',
    email: 'dev90946064@gmail.com',
    addressLine: 'Apt 1402, The Camellias, Golf Course Road',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122002',
    addressType: 'Home'
  });

  const [deliveryOption, setDeliveryOption] = useState<'Standard' | 'Express'>('Standard');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit/Debit Card' | 'Cash on Delivery'>('UPI');
  const [upiId, setUpiId] = useState('dev@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('892');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const finalDeliveryFee = deliveryOption === 'Express' ? 199 : deliveryFee;
  const finalTotal = subtotal - discountAmount + finalDeliveryFee + taxAmount;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.addressLine || !address.pincode) {
      alert('Please fill in all required delivery details.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Trigger luxury confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#c5a059', '#ffffff', '#e5e5e5', '#0a0a0a']
        });
      } catch (err) {
        // Safe fallback if canvas is restricted
      }

      placeOrder({
        address,
        paymentMethod,
        deliveryOption
      });
      setIsSubmitting(false);
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-display font-light text-white mb-4">No items to checkout</h2>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-3 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest"
        >
          Return to Collections
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-page" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('cart')}
            className="p-2 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer border border-zinc-800"
            aria-label="Back to Cart"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-0.5">
              <span>Shopping Bag</span>
              <span>/</span>
              <span className="text-[#c5a059]">Secure Checkout</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
              MENZO Concierge Checkout
            </h1>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#c5a059] bg-[#c5a059]/10 px-3 py-1.5 rounded border border-[#c5a059]/30">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Delivery Address & Payment (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Step 1: Customer Information & Delivery Address */}
          <div className="p-6 rounded-xl bg-[#0c0c0c] border border-zinc-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2.5 font-display text-base font-medium text-white">
                <span className="w-6 h-6 rounded-full bg-[#c5a059] text-black text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <span>Customer & Shipping Information</span>
              </div>
              <span className="text-xs text-zinc-400 font-light">All fields required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  id="checkout-fullname"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  placeholder="e.g. Vikramaditya Sengupta"
                  className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  id="checkout-phone"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Email Address (For Atelier Dispatch Tracking) *
                </label>
                <input
                  type="email"
                  required
                  id="checkout-email"
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  placeholder="e.g. gentleman@menzo.luxury"
                  className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Street Address & Residence *
                </label>
                <input
                  type="text"
                  required
                  id="checkout-address"
                  value={address.addressLine}
                  onChange={(e) => setAddress({ ...address, addressLine: e.target.value })}
                  placeholder="Apartment, Penthouse, Suite, Street"
                  className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  required
                  id="checkout-city"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="e.g. Mumbai, New Delhi"
                  className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-300 font-medium mb-1.5">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    id="checkout-state"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    placeholder="Maharashtra"
                    className="w-full px-3 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
                <div>
                  <label className="block text-zinc-300 font-medium mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    id="checkout-pincode"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '') })}
                    placeholder="400001"
                    className="w-full px-3 py-2.5 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Delivery Options */}
          <div className="p-6 rounded-xl bg-[#0c0c0c] border border-zinc-800 space-y-4">
            <div className="flex items-center gap-2.5 font-display text-base font-medium text-white pb-3 border-b border-zinc-800">
              <span className="w-6 h-6 rounded-full bg-[#c5a059] text-black text-xs font-bold flex items-center justify-center">
                2
              </span>
              <span>Delivery Speed & White-Glove Handling</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Standard */}
              <label 
                className={`p-4 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                  deliveryOption === 'Standard'
                    ? 'border-[#c5a059] bg-[#c5a059]/10 text-white ring-1 ring-[#c5a059]'
                    : 'border-zinc-800 bg-black text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-white">Standard Atelier Delivery</span>
                  <input
                    type="radio"
                    name="deliverySpeed"
                    checked={deliveryOption === 'Standard'}
                    onChange={() => setDeliveryOption('Standard')}
                    className="text-[#c5a059] focus:ring-0 accent-[#c5a059]"
                  />
                </div>
                <p className="text-[11px] text-zinc-400 font-light">Delivered within 3–4 business days with signature tracking.</p>
                <div className="mt-3 text-xs font-semibold text-[#c5a059]">
                  {deliveryFee === 0 ? 'COMPLIMENTARY' : '₹150'}
                </div>
              </label>

              {/* Express */}
              <label 
                className={`p-4 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                  deliveryOption === 'Express'
                    ? 'border-[#c5a059] bg-[#c5a059]/10 text-white ring-1 ring-[#c5a059]'
                    : 'border-zinc-800 bg-black text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-white">Express Air Priority</span>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider bg-[#c5a059] text-black">FASTEST</span>
                  </div>
                  <input
                    type="radio"
                    name="deliverySpeed"
                    checked={deliveryOption === 'Express'}
                    onChange={() => setDeliveryOption('Express')}
                    className="text-[#c5a059] focus:ring-0 accent-[#c5a059]"
                  />
                </div>
                <p className="text-[11px] text-zinc-400 font-light">Guaranteed within 24-48 hours via BlueDart Gold Flight Concierge.</p>
                <div className="mt-3 text-xs font-semibold text-[#c5a059]">
                  ₹199
                </div>
              </label>
            </div>
          </div>

          {/* Step 3: Payment Options */}
          <div className="p-6 rounded-xl bg-[#0c0c0c] border border-zinc-800 space-y-4">
            <div className="flex items-center gap-2.5 font-display text-base font-medium text-white pb-3 border-b border-zinc-800">
              <span className="w-6 h-6 rounded-full bg-[#c5a059] text-black text-xs font-bold flex items-center justify-center">
                3
              </span>
              <span>Payment Method</span>
            </div>

            <div className="space-y-3">
              {/* UPI */}
              <div 
                onClick={() => setPaymentMethod('UPI')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'UPI'
                    ? 'border-[#c5a059] bg-[#c5a059]/10 ring-1 ring-[#c5a059]'
                    : 'border-zinc-800 bg-black hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-[#c5a059]" />
                    <div>
                      <span className="text-xs font-semibold text-white">Instant UPI (GPay / PhonePe / Paytm / Cred)</span>
                      <p className="text-[11px] text-zinc-400 font-light">Fastest zero-fee instant authorization</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'UPI'}
                    onChange={() => setPaymentMethod('UPI')}
                    className="text-[#c5a059] focus:ring-0 accent-[#c5a059]"
                  />
                </div>

                {paymentMethod === 'UPI' && (
                  <div className="mt-4 pt-3 border-t border-zinc-800 flex gap-2 animate-in fade-in duration-200">
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter your VPA / UPI ID (e.g. mobile@upi)"
                      className="flex-1 px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                    />
                    <span className="px-3 py-2 bg-[#c5a059]/20 text-[#c5a059] text-xs font-bold rounded flex items-center gap-1 border border-[#c5a059]/30">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  </div>
                )}
              </div>

              {/* Credit / Debit Card */}
              <div 
                onClick={() => setPaymentMethod('Credit/Debit Card')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'Credit/Debit Card'
                    ? 'border-[#c5a059] bg-[#c5a059]/10 ring-1 ring-[#c5a059]'
                    : 'border-zinc-800 bg-black hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-[#c5a059]" />
                    <div>
                      <span className="text-xs font-semibold text-white">Credit / Debit Card (Visa, Master, Amex)</span>
                      <p className="text-[11px] text-zinc-400 font-light">All major luxury bank cards supported</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'Credit/Debit Card'}
                    onChange={() => setPaymentMethod('Credit/Debit Card')}
                    className="text-[#c5a059] focus:ring-0 accent-[#c5a059]"
                  />
                </div>

                {paymentMethod === 'Credit/Debit Card' && (
                  <div className="mt-4 pt-3 border-t border-zinc-800 space-y-3 animate-in fade-in duration-200 text-xs">
                    <div>
                      <label className="block text-zinc-300 font-medium mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4532 0000 0000 0000"
                        className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-white font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-zinc-300 font-medium mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-zinc-300 font-medium mb-1">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          className="w-full px-3 py-2 rounded bg-zinc-900 border border-zinc-800 text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Cash on Delivery */}
              <div 
                onClick={() => setPaymentMethod('Cash on Delivery')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-[#c5a059] bg-[#c5a059]/10 ring-1 ring-[#c5a059]'
                    : 'border-zinc-800 bg-black hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Banknote className="w-5 h-5 text-[#c5a059]" />
                    <div>
                      <span className="text-xs font-semibold text-white">Cash on Delivery (COD)</span>
                      <p className="text-[11px] text-zinc-400 font-light">Pay via cash or QR scanner at your doorstep</p>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'Cash on Delivery'}
                    onChange={() => setPaymentMethod('Cash on Delivery')}
                    className="text-[#c5a059] focus:ring-0 accent-[#c5a059]"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right: Order Breakdown & Place Order CTA (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 bg-[#0c0c0c] rounded-xl p-6 border border-zinc-800 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h2 className="font-display text-base font-bold uppercase tracking-widest text-white">
                Order Summary ({cart.length} Items)
              </h2>
              <button
                type="button"
                onClick={() => setActiveView('cart')}
                className="text-xs text-[#c5a059] hover:underline font-medium"
              >
                Edit Bag
              </button>
            </div>

            {/* Mini Items Preview */}
            <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white truncate">{item.product.name}</h4>
                    <p className="text-zinc-400 text-[11px] font-light">
                      Size: {item.selectedSize} • Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-white">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Pricing calculations */}
            <div className="space-y-2.5 text-xs text-zinc-300 pt-4 border-t border-zinc-800/80">
              <div className="flex justify-between">
                <span className="font-light text-zinc-400">Subtotal</span>
                <span className="text-white font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Privilege Voucher Discount</span>
                  <span className="font-medium">-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="font-light text-zinc-400">Delivery Option ({deliveryOption})</span>
                <span className="text-[#c5a059] font-medium">
                  {finalDeliveryFee === 0 ? 'COMPLIMENTARY' : `₹${finalDeliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-light text-zinc-400">Luxury GST (5%)</span>
                <span className="text-white font-medium">₹{taxAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-3 border-t border-zinc-800 flex justify-between items-baseline text-white">
                <span className="text-sm font-semibold uppercase tracking-wider">Total Payable</span>
                <span className="text-2xl font-light text-[#c5a059]">
                  ₹{finalTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* PLACE ORDER Button */}
            <button
              type="submit"
              id="place-order-submit-btn"
              disabled={isSubmitting}
              className="w-full py-4 rounded bg-[#c5a059] hover:brightness-110 text-black font-bold text-xs uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin text-black" />
                  <span>Authorizing Atelier Order...</span>
                </span>
              ) : (
                <span>PLACE ORDER • ₹{finalTotal.toLocaleString('en-IN')}</span>
              )}
            </button>

            <div className="pt-4 border-t border-zinc-800/80 space-y-2 text-[11px] text-zinc-400 font-light">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Encrypted PCI-DSS Level 1 compliant gateway</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Signature on delivery mandatory for security</span>
              </div>
            </div>

          </div>
        </div>

      </form>

    </div>
  );
};
