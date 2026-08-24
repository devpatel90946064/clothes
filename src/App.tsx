import React, { useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProducts } from './components/FeaturedProducts';
import { ShopCatalogView } from './components/ShopCatalogView';
import { ProductDetailsView } from './components/ProductDetailsView';
import { CartDrawer } from './components/CartDrawer';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { OrderSuccessView } from './components/OrderSuccessView';
import { WishlistPage } from './components/WishlistPage';
import { AccountPage } from './components/AccountPage';
import { PromoBannerSection } from './components/PromoBannerSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SearchModal } from './components/SearchModal';
import { QuickViewModal } from './components/QuickViewModal';
import { Footer } from './components/Footer';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activeView, toasts, removeToast } = useShop();

  // Scroll to top on view switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 flex flex-col font-sans selection:bg-[#c5a059] selection:text-black">
      {/* Top Main Navigation */}
      <Navbar />

      {/* Main View Switcher */}
      <main className="flex-1">
        {activeView === 'home' && (
          <div className="space-y-4">
            <Hero />
            <CategoriesSection />
            <FeaturedProducts />
            <PromoBannerSection />
            <ReviewsSection />
          </div>
        )}

        {activeView === 'shop' && <ShopCatalogView />}
        {activeView === 'product-details' && <ProductDetailsView />}
        {activeView === 'cart' && <CartPage />}
        {activeView === 'checkout' && <CheckoutPage />}
        {activeView === 'order-success' && <OrderSuccessView />}
        {activeView === 'wishlist' && <WishlistPage />}
        {activeView === 'account' && <AccountPage />}
      </main>

      {/* Global Drawers & Modals */}
      <CartDrawer />
      <SearchModal />
      <QuickViewModal />

      {/* Luxury Footer */}
      <Footer />

      {/* Global Toast Notification System */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto p-4 rounded-xl bg-[#0c0c0c]/95 backdrop-blur-md border border-zinc-800 shadow-2xl flex items-center justify-between gap-3 text-xs text-white animate-in slide-in-from-bottom-5 duration-300"
          >
            <div className="flex items-center gap-3">
              {toast.type === 'success' && (
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4" />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-6 h-6 rounded-full bg-[#c5a059]/20 text-[#c5a059] flex items-center justify-center flex-shrink-0">
                  <Info className="w-4 h-4" />
                </div>
              )}
              <span className="font-medium text-zinc-200">{toast.message}</span>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-zinc-500 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}

export default App;
