import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Flame } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';

export const FeaturedProducts: React.FC = () => {
  const { navigateToCategory } = useShop();
  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'bestsellers' | 'jackets' | 'shirts'>('all');

  const filteredList = PRODUCTS.filter((item) => {
    if (activeTab === 'new') return item.isNewArrival;
    if (activeTab === 'bestsellers') return item.isBestSeller;
    if (activeTab === 'jackets') return item.category === 'Jackets';
    if (activeTab === 'shirts') return item.category === 'Shirts';
    return true;
  });

  const tabs = [
    { id: 'all' as const, label: 'All Featured', icon: Sparkles },
    { id: 'new' as const, label: 'New Arrivals', isHot: true },
    { id: 'bestsellers' as const, label: 'Best Sellers' },
    { id: 'jackets' as const, label: 'Leather & Coats' },
    { id: 'shirts' as const, label: 'Tailored Shirts' },
  ];

  return (
    <section 
      id="featured-products-section"
      className="py-20 bg-[#0a0a0a] relative border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Curated Runway Edits
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight">
              Featured Luxury Collection
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl font-light">
              Precision-crafted wardrobe essentials sourced from world-class ateliers. Explore our signature silhouettes.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0c0c0c] border border-zinc-800 overflow-x-auto max-w-full">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`featured-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded text-[10px] uppercase font-bold tracking-widest whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-white text-black shadow-md'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {tab.isHot && <Flame className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-[#ff4e4e]'}`} />}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid (At least 12 products) */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <AnimatePresence>
            {filteredList.slice(0, 12).map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                featuredBadge={product.isBestSeller ? 'Best Seller' : undefined}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Explore Full Catalog CTA */}
        <div className="mt-14 text-center">
          <button
            id="featured-explore-all-btn"
            onClick={() => navigateToCategory('All')}
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-zinc-900 hover:bg-[#c5a059] text-zinc-300 hover:text-black font-bold text-[11px] tracking-widest uppercase border border-zinc-800 hover:border-[#c5a059] transition-all group shadow-lg cursor-pointer"
          >
            <span>Explore All 120+ Menswear Styles</span>
            <ArrowRight className="w-4 h-4 text-[#c5a059] group-hover:text-black group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
