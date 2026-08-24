import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useShop } from '../context/ShopContext';

export const CategoriesSection: React.FC = () => {
  const { navigateToCategory } = useShop();

  return (
    <section 
      id="categories-section"
      className="py-20 bg-[#0a0a0a] relative border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Curated Departments
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight">
              Product Categories
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-xl font-light">
              Immerse yourself in precision cuts, organic fabrications, and bespoke craftsmanship designed for the contemporary wardrobe.
            </p>
          </div>

          <button
            id="cat-view-all-btn"
            onClick={() => navigateToCategory('All')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#c5a059] hover:text-white transition-colors group cursor-pointer"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 10 Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-5">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              id={`category-card-${cat.slug.toLowerCase()}`}
              onClick={() => navigateToCategory(cat.slug)}
              className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[3/4] bg-[#0c0c0c] border border-zinc-800 hover:border-[#c5a059] shadow-lg transition-all duration-300"
            >
              {/* Category Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-[0.65] group-hover:brightness-[0.85]"
                loading="lazy"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent group-hover:via-[#0a0a0a]/20 transition-all duration-300" />

              {/* Tag / Item count badge top right */}
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[9px] font-bold uppercase tracking-wider text-zinc-300 border border-zinc-700">
                  {cat.itemCount}+ Styles
                </span>
              </div>

              {/* Card Bottom Meta */}
              <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col justify-end">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#c5a059] mb-1">
                  MENZO Homme
                </span>
                <h3 className="text-base sm:text-lg font-display font-medium text-white group-hover:text-[#c5a059] transition-colors leading-snug">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  {cat.tagline}
                </p>

                {/* Micro CTA arrow */}
                <div className="mt-2 flex items-center gap-1 text-[10px] uppercase tracking-wider text-zinc-300 group-hover:text-white font-bold">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-[#c5a059]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
