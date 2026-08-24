import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck,
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const OrderSuccessView: React.FC = () => {
  const { latestOrder, setActiveView, setSelectedOrderForTracking } = useShop();

  if (!latestOrder) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">No recent order found</h2>
        <button
          onClick={() => setActiveView('home')}
          className="px-6 py-2.5 bg-[#d4af37] text-black font-bold rounded-xl text-xs uppercase"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const handleTrackLive = () => {
    setSelectedOrderForTracking(latestOrder);
    setActiveView('account');
  };

  return (
    <div id="order-success-view" className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[#0c0c0c] rounded-xl p-6 sm:p-10 border border-zinc-800 shadow-2xl text-center space-y-8"
      >
        {/* Top Celebration Icon */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#c5a059] flex items-center justify-center text-black shadow-2xl mb-4">
            <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#c5a059]">
            Payment Authorized & Confirmed
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-light text-white mt-1">
            Thank You For Your Order
          </h1>
          <p className="text-sm text-zinc-400 font-light max-w-md mt-2">
            Your sartorial menswear garments are being inspected and packaged in our central atelier with cedar protectors.
          </p>
        </div>

        {/* Order Identifier & Delivery Info Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded bg-black border border-zinc-800 text-left text-xs">
          <div>
            <span className="text-zinc-500 block mb-1 font-light">Order Reference</span>
            <span className="font-mono font-bold text-white text-sm text-[#c5a059]">{latestOrder.id}</span>
          </div>
          <div>
            <span className="text-zinc-500 block mb-1 font-light">Estimated Delivery</span>
            <span className="font-medium text-white flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#c5a059]" />
              {latestOrder.estimatedDelivery}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block mb-1 font-light">Total Paid</span>
            <span className="font-semibold text-white text-sm">₹{latestOrder.total.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Purchased Items List */}
        <div className="text-left">
          <h3 className="text-xs uppercase font-bold tracking-widest text-zinc-300 mb-3 pb-2 border-b border-zinc-800">
            Order Items ({latestOrder.items.length})
          </h3>
          <div className="divide-y divide-zinc-800/80 max-h-56 overflow-y-auto pr-2">
            {latestOrder.items.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                  />
                  <div>
                    <span className="text-[9px] uppercase font-bold text-[#c5a059]">{item.product.brand}</span>
                    <h4 className="font-medium text-white line-clamp-1">{item.product.name}</h4>
                    <p className="text-zinc-400 text-[11px] font-light">
                      Size: {item.selectedSize} • Color: {item.selectedColor.name} • Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-white whitespace-nowrap">
                  ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address Summary */}
        <div className="p-4 rounded bg-zinc-900 border border-zinc-800 text-left text-xs flex items-start gap-3">
          <MapPin className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white block">
              Delivering to {latestOrder.shippingAddress.fullName} ({latestOrder.shippingAddress.phone})
            </span>
            <p className="text-zinc-400 mt-0.5 font-light">
              {latestOrder.shippingAddress.addressLine}, {latestOrder.shippingAddress.city}, {latestOrder.shippingAddress.state} - {latestOrder.shippingAddress.pincode}
            </p>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-zinc-800">
          <button
            id="order-success-track-btn"
            onClick={handleTrackLive}
            className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#c5a059] hover:brightness-110 text-black font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Truck className="w-4 h-4" />
            <span>Track Order Timeline</span>
          </button>

          <button
            id="order-success-shop-btn"
            onClick={() => setActiveView('shop')}
            className="w-full sm:w-auto px-8 py-3.5 rounded bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider border border-zinc-800 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </motion.div>

    </div>
  );
};
