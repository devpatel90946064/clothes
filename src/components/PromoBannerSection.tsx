import React from 'react';
import { ArrowRight, Sparkles, Tag, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { OFFERS } from '../data/offers';

export const PromoBannerSection: React.FC = () => {
  const { setActiveView, updateFilter, applyCoupon } = useShop();

  const handleBannerClick = (category?: string, coupon?: string) => {
    if (category) {
      updateFilter('category', category);
    }
    if (coupon) {
      applyCoupon(coupon);
    }
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="promo-banners" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Banner 1: End of Season Sale */}
        <div 
          onClick={() => handleBannerClick(undefined, 'SEASON50')}
          className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-auto sm:h-80 bg-[#0c0c0c] border border-zinc-800 hover:border-[#c5a059] group cursor-pointer shadow-xl flex flex-col justify-end p-6 sm:p-8 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop"
            alt="End of Season Sale"
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.35] group-hover:scale-105 group-hover:brightness-[0.4] transition-all duration-700"
          />
          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#ff4e4e] text-[9px] font-bold tracking-widest text-white uppercase shadow-lg">
              <Zap className="w-3 h-3 fill-white" /> LIMITED PRIVILEGE
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-medium text-white leading-tight">
              End of Season Finale
            </h3>
            <p className="text-xs text-zinc-400 font-light">
              Save up to 50% on signature tailored blazers and trench coats.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#c5a059] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              <span>Code: SEASON50 • Shop Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Banner 2: New Arrivals Runway Edit */}
        <div 
          onClick={() => handleBannerClick('Shirts')}
          className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-auto sm:h-80 bg-[#0c0c0c] border border-zinc-800 hover:border-[#c5a059] group cursor-pointer shadow-xl flex flex-col justify-end p-6 sm:p-8 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=1200&auto=format&fit=crop"
            alt="New Arrivals"
            className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.35] group-hover:scale-105 group-hover:brightness-[0.4] transition-all duration-700"
          />
          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white text-black text-[9px] font-bold tracking-widest uppercase shadow-lg">
              <Sparkles className="w-3 h-3" /> NEW RUNWAY DROP
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-medium text-white leading-tight">
              Spring / Summer 2026
            </h3>
            <p className="text-xs text-zinc-400 font-light">
              Crisp Italian linens and breathable Egyptian cotton essentials.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Banner 3: Polo Bundle */}
        <div 
          onClick={() => handleBannerClick('T-Shirts', 'BUNDLE10')}
          className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-auto sm:h-80 bg-[#0c0c0c] border border-zinc-800 hover:border-[#c5a059] group cursor-pointer shadow-xl flex flex-col justify-end p-6 sm:p-8 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop"
            alt="Polo T-shirts"
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.32] group-hover:scale-105 group-hover:brightness-[0.38] transition-all duration-700"
          />
          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#c5a059]/20 text-[9px] font-bold tracking-widest text-[#c5a059] uppercase border border-[#c5a059]/40 shadow-lg">
              <Tag className="w-3 h-3" /> ATELIER PRIVILEGE
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-medium text-white leading-tight">
              Luxury Polo Curation
            </h3>
            <p className="text-xs text-zinc-400 font-light">
              Buy 2 Get 1 Complimentary on all Supima knit polos.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-bold text-[#c5a059] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              <span>Unlock Privilege Offer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};
