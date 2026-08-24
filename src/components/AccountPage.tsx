import React, { useState } from 'react';
import { 
  User, 
  Package, 
  Heart, 
  MapPin, 
  CreditCard, 
  Bell, 
  LogOut, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  Calendar, 
  X, 
  Clock, 
  ArrowRight,
  Plus
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Order, ShippingAddress } from '../types';

export const AccountPage: React.FC = () => {
  const { 
    user, 
    orders, 
    wishlist, 
    savedAddresses, 
    addSavedAddress, 
    selectedOrderForTracking, 
    setSelectedOrderForTracking, 
    setActiveView 
  } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses' | 'payments' | 'notifications'>('orders');
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [newAddr, setNewAddr] = useState<ShippingAddress>({
    fullName: user.name,
    phone: user.phone,
    email: user.email,
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    addressType: 'Home'
  });

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.addressLine || !newAddr.city || !newAddr.pincode) return;
    addSavedAddress(newAddr);
    setShowAddAddressModal(false);
  };

  const navItems = [
    { id: 'orders' as const, label: 'My Orders', icon: Package, count: orders.length },
    { id: 'profile' as const, label: 'Profile & VIP Tier', icon: User },
    { id: 'addresses' as const, label: 'Saved Addresses', icon: MapPin, count: savedAddresses.length },
    { id: 'payments' as const, label: 'Payment Methods', icon: CreditCard },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
  ];

  return (
    <div id="account-dashboard-page" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Title & VIP Status Header */}
      <div className="p-6 sm:p-8 rounded-xl bg-[#0c0c0c] border border-zinc-800 shadow-2xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-[#c5a059] flex items-center justify-center text-black font-display font-bold text-2xl shadow-xl">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-display font-light text-white">
                {user.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#c5a059] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#c5a059]" /> VIP PLATINUM
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1 font-light">{user.email} • {user.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 border-t md:border-t-0 border-zinc-800 pt-4 md:pt-0 w-full md:w-auto justify-between md:justify-end">
          <div className="text-left md:text-right">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Atelier Points</span>
            <div className="text-xl font-display font-bold text-[#c5a059]">
              {user.loyaltyPoints} PTS
            </div>
          </div>
          <div className="text-left md:text-right">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Privilege Status</span>
            <div className="text-sm font-medium text-white">Complimentary Concierge</div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar (3 Cols) */}
        <div className="lg:col-span-3">
          <div className="bg-[#0c0c0c] rounded-xl p-4 border border-zinc-800 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`account-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#c5a059] text-black shadow-md'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isActive ? 'bg-black text-[#c5a059]' : 'bg-zinc-900 text-zinc-400'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 border-t border-zinc-800">
              <button
                onClick={() => setActiveView('wishlist')}
                className="w-full px-3.5 py-2.5 rounded text-xs font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-rose-400" />
                  <span>My Wishlist</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-900 text-zinc-400">
                  {wishlist.length}
                </span>
              </button>

              <button
                onClick={() => setActiveView('home')}
                className="w-full px-3.5 py-2.5 rounded text-xs font-semibold text-rose-400 hover:bg-rose-500/10 flex items-center gap-2.5 mt-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout Session</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Panel (9 Cols) */}
        <div className="lg:col-span-9">
          
          {/* TAB 1: My Orders */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display font-light text-white">
                  Order History & Dispatch Tracking
                </h2>
                <span className="text-xs text-zinc-500 font-light">{orders.length} total orders</span>
              </div>

              {orders.length === 0 ? (
                <div className="bg-[#0c0c0c] rounded-xl p-12 text-center border border-zinc-800">
                  <Package className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
                  <h3 className="text-base font-medium text-white mb-1">No Orders Yet</h3>
                  <p className="text-xs text-zinc-400 font-light mb-6">When you place an order, live tracking will appear here.</p>
                  <button
                    onClick={() => setActiveView('shop')}
                    className="px-6 py-2.5 bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest rounded"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      id={`order-card-${ord.id}`}
                      className="bg-[#0c0c0c] rounded-xl p-5 sm:p-6 border border-zinc-800 space-y-4"
                    >
                      {/* Order Header Row */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-zinc-800 gap-2">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                            Order ID
                          </span>
                          <div className="font-mono font-bold text-white text-sm text-[#c5a059]">
                            {ord.id}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs">
                          <div>
                            <span className="text-zinc-500 block font-light">Date</span>
                            <span className="text-zinc-200 font-medium">{ord.date}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500 block font-light">Total</span>
                            <span className="text-white font-semibold">₹{ord.total.toLocaleString('en-IN')}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500 block font-light">Status</span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold ${
                              ord.status === 'Delivered'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : ord.status === 'Out for Delivery'
                                  ? 'bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30'
                                  : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                            }`}>
                              {ord.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Items in this order */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {ord.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-3 bg-black p-2.5 rounded border border-zinc-800">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-12 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <span className="text-[9px] uppercase font-bold text-[#c5a059]">{item.product.brand}</span>
                              <h4 className="text-xs font-medium text-white truncate">{item.product.name}</h4>
                              <p className="text-[11px] text-zinc-400 font-light">
                                Size: {item.selectedSize} • Qty: {item.quantity} • ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer tracking button */}
                      <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
                        <span className="text-zinc-400 font-light flex items-center gap-1.5">
                          <Truck className="w-3.5 h-3.5 text-[#c5a059]" />
                          Estimated Delivery: <strong className="text-white ml-1 font-medium">{ord.estimatedDelivery}</strong>
                        </span>

                        <button
                          id={`track-order-btn-${ord.id}`}
                          onClick={() => setSelectedOrderForTracking(ord)}
                          className="px-4 py-2 rounded bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border border-zinc-700"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>Track Order</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Profile & VIP Tier */}
          {activeTab === 'profile' && (
            <div className="bg-[#0c0c0c] rounded-xl p-6 sm:p-8 border border-zinc-800 space-y-6">
              <h2 className="text-xl font-display font-light text-white pb-4 border-b border-zinc-800">
                VIP Profile & Membership Privileges
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <label className="text-zinc-400 block mb-1 font-light">Full Name</label>
                  <input
                    type="text"
                    disabled
                    value={user.name}
                    className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1 font-light">Email Address</label>
                  <input
                    type="email"
                    disabled
                    value={user.email}
                    className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1 font-light">Mobile Contact</label>
                  <input
                    type="tel"
                    disabled
                    value={user.phone}
                    className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-white"
                  />
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1 font-light">Tier Level</label>
                  <input
                    type="text"
                    disabled
                    value={user.tier}
                    className="w-full px-3.5 py-2.5 rounded bg-black border border-zinc-800 text-[#c5a059] font-bold"
                  />
                </div>
              </div>

              <div className="p-4 rounded bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs text-zinc-300 font-light">
                <span className="font-bold uppercase tracking-widest text-[10px] text-[#c5a059] block">
                  Your VIP Privileges Active:
                </span>
                <p>• Complimentary express courier dispatch on all orders</p>
                <p>• 48-Hour early access to seasonal runway drops</p>
                <p>• Dedicated personal styling advisor via WhatsApp</p>
              </div>
            </div>
          )}

          {/* TAB 3: Saved Addresses */}
          {activeTab === 'addresses' && (
            <div className="bg-[#0c0c0c] rounded-xl p-6 sm:p-8 border border-zinc-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <h2 className="text-xl font-display font-light text-white">Saved Delivery Addresses</h2>
                <button
                  id="add-new-address-btn"
                  onClick={() => setShowAddAddressModal(true)}
                  className="px-3.5 py-2 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Address
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedAddresses.map((addr, idx) => (
                  <div key={idx} className="p-4 rounded bg-black border border-zinc-800 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-zinc-900 text-[10px] font-bold text-zinc-300">
                        {addr.addressType}
                      </span>
                      {idx === 0 && (
                        <span className="text-[10px] font-bold text-[#c5a059]">DEFAULT</span>
                      )}
                    </div>
                    <h4 className="font-medium text-white text-sm">{addr.fullName}</h4>
                    <p className="text-zinc-400 font-light">{addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="text-zinc-500 font-mono">{addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Payment Methods */}
          {activeTab === 'payments' && (
            <div className="bg-[#0c0c0c] rounded-xl p-6 sm:p-8 border border-zinc-800 space-y-6">
              <h2 className="text-xl font-display font-light text-white pb-4 border-b border-zinc-800">
                Saved Payment Methods
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded bg-black border border-zinc-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-[#c5a059]" />
                    <div>
                      <span className="font-medium text-white block">HDFC Infinia Metal Card •••• 8821</span>
                      <span className="text-zinc-500 text-[11px] font-light">Expires 08/29 • Primary</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    Active
                  </span>
                </div>

                <div className="p-4 rounded bg-black border border-zinc-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-[#c5a059]" />
                    <div>
                      <span className="font-medium text-white block">UPI VPA: dev@okhdfcbank</span>
                      <span className="text-zinc-500 text-[11px] font-light">Instant 1-Click Pay</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Notifications */}
          {activeTab === 'notifications' && (
            <div className="bg-[#0c0c0c] rounded-xl p-6 sm:p-8 border border-zinc-800 space-y-6">
              <h2 className="text-xl font-display font-light text-white pb-4 border-b border-zinc-800">
                Notification Preferences
              </h2>
              <div className="space-y-4 text-xs text-zinc-300 font-light">
                <label className="flex items-center justify-between p-3 rounded bg-black border border-zinc-800 cursor-pointer">
                  <span>Order Dispatch & Live Tracking SMS Alerts</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#c5a059] rounded" />
                </label>
                <label className="flex items-center justify-between p-3 rounded bg-black border border-zinc-800 cursor-pointer">
                  <span>Exclusive Runway Drop Invitations via Email</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#c5a059] rounded" />
                </label>
                <label className="flex items-center justify-between p-3 rounded bg-black border border-zinc-800 cursor-pointer">
                  <span>Concierge WhatsApp Support Updates</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#c5a059] rounded" />
                </label>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Order Tracking Modal */}
      {selectedOrderForTracking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0c0c0c] rounded-xl max-w-lg w-full p-6 sm:p-8 border border-zinc-800 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a059]">
                  Order Tracking
                </span>
                <h3 className="text-lg font-display font-light text-white">{selectedOrderForTracking.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrderForTracking(null)}
                className="p-1.5 rounded text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Timeline Steps */}
            <div className="space-y-6 py-2">
              {selectedOrderForTracking.trackingSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4 relative">
                  {/* Vertical connector line */}
                  {idx < selectedOrderForTracking.trackingSteps.length - 1 && (
                    <div 
                      className={`absolute left-3 top-7 bottom-0 w-0.5 -mb-6 ${
                        step.completed ? 'bg-[#c5a059]' : 'bg-zinc-800'
                      }`} 
                    />
                  )}

                  {/* Step icon */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                    step.current
                      ? 'bg-[#c5a059] text-black ring-4 ring-[#c5a059]/20'
                      : step.completed
                        ? 'bg-[#c5a059] text-black'
                        : 'bg-zinc-800 text-zinc-500'
                  }`}>
                    {step.completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                  </div>

                  {/* Step details */}
                  <div className="text-xs">
                    <h4 className={`font-semibold ${step.completed || step.current ? 'text-white' : 'text-zinc-500'}`}>
                      {step.title}
                    </h4>
                    <p className="text-zinc-400 mt-0.5 font-light">{step.description}</p>
                    <span className="text-[10px] text-zinc-500 font-mono mt-1 block">{step.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-light">Carrier: BlueDart Gold Express</span>
              <button
                onClick={() => setSelectedOrderForTracking(null)}
                className="px-5 py-2 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add Address Modal */}
      {showAddAddressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#0c0c0c] rounded-xl max-w-md w-full p-6 border border-zinc-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="font-medium text-white text-base">Add New Address</h3>
              <button onClick={() => setShowAddAddressModal(false)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewAddress} className="space-y-3 text-xs">
              <div>
                <label className="text-zinc-300 block mb-1 font-light">Address Line</label>
                <input
                  type="text"
                  required
                  value={newAddr.addressLine}
                  onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                  placeholder="Street / Apartment"
                  className="w-full px-3 py-2 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-zinc-300 block mb-1 font-light">City</label>
                  <input
                    type="text"
                    required
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
                <div>
                  <label className="text-zinc-300 block mb-1 font-light">PIN Code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={newAddr.pincode}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-black border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest mt-4 cursor-pointer"
              >
                Save Address
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
