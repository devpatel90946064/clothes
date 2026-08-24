import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Star,
  Award,
  ChevronDown
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Hero: React.FC = () => {
  const { navigateToCategory, setActiveView } = useShop();

  return (
    <section 
      id="hero-section"
      className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a] border-b border-zinc-800"
    >
      {/* Background Model Image with Dark Vignettes */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Men's High Fashion Model"
          className="w-full h-full object-cover object-top filter brightness-[0.4] contrast-[1.1]"
          loading="eager"
        />
        {/* Layered dark vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-700/20 via-transparent to-transparent" />
      </div>

      {/* Atmospheric Huge Watermark Branding */}
      <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:flex items-center justify-center opacity-10 pointer-events-none select-none">
        <div className="text-[14rem] font-black italic tracking-tighter text-white">MENZO</div>
      </div>

      {/* Floating Badges */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="hidden lg:flex absolute top-24 right-12 xl:right-24 z-10 bg-[#0c0c0c]/90 rounded-2xl p-4 max-w-xs items-center gap-3 border border-zinc-800 shadow-2xl backdrop-blur-md"
      >
        <div className="w-11 h-11 rounded-xl bg-[#c5a059] flex items-center justify-center text-black shadow-lg">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1 text-[#c5a059] text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-[#c5a059]" />
            <span>4.9 / 5.0 Rating</span>
          </div>
          <p className="text-[11px] text-zinc-400 font-medium">Over 24,000+ gentlemen styled across the globe</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="hidden lg:flex absolute bottom-24 right-16 xl:right-32 z-10 bg-[#0c0c0c]/90 rounded-2xl p-4 max-w-xs items-center gap-3 border border-zinc-800 shadow-2xl backdrop-blur-md"
      >
        <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center text-[#c5a059]">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a059]">
            Atelier Edition 2026
          </span>
          <p className="text-[11px] text-zinc-300 font-semibold">Italian Selvedge & Nappa Lambskin Drops</p>
        </div>
      </motion.div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl">
          
          {/* Eyebrow badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] uppercase tracking-[0.4em] text-[#c5a059] mb-3 font-bold flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] animate-pulse" />
            <span>The Autumn & Winter Collection</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl xl:text-7xl font-light text-white tracking-tight leading-[1.05] mb-6"
          >
            UPGRADE YOUR <br />
            <span className="font-serif italic font-normal text-[#c5a059]">STYLE.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-zinc-400 font-light max-w-lg leading-relaxed mb-8"
          >
            Premium branded clothing curated for the modern man. Elegance defined by quality, precision tailoring, selvedge denim, and handcrafted footwear.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <button
              id="hero-shop-men-btn"
              onClick={() => navigateToCategory('All')}
              className="bg-white text-black px-7 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-[#c5a059] hover:text-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              id="hero-explore-collection-btn"
              onClick={() => {
                const target = document.getElementById('categories-section');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setActiveView('shop');
                }
              }}
              className="border border-zinc-700 hover:border-white text-white px-7 py-3 text-[11px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore</span>
            </button>
          </motion.div>

          {/* Trust Value Badges Footer */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 pt-6 border-t border-zinc-800 grid grid-cols-3 gap-4 text-[11px] text-zinc-400 tracking-wider"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
              <span>Certified Designer Brands</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
              <span>Priority Express Dispatch</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
              <span>15-Day Doorstep Returns</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Down Scroll Indicator */}
      <a 
        href="#categories-section"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 text-zinc-500 hover:text-[#c5a059] transition-colors p-2 flex flex-col items-center gap-1"
        aria-label="Scroll to categories"
      >
        <span className="text-[9px] uppercase tracking-widest font-semibold">Explore</span>
        <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
};
