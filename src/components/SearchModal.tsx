import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Clock, 
  TrendingUp, 
  ArrowRight, 
  Star, 
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

export const SearchModal: React.FC = () => {
  const { 
    searchModalOpen, 
    setSearchModalOpen, 
    recentSearches, 
    addRecentSearch, 
    clearRecentSearches, 
    openProductDetails, 
    updateFilter, 
    setActiveView 
  } = useShop();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [searchModalOpen]);

  if (!searchModalOpen) return null;

  const popularSearches = [
    'Leather Jacket',
    'Oxford Shirt',
    'Selvedge Denim',
    'White Sneakers',
    'Pleated Trousers',
    'Aviator Watch',
    'Polo T-Shirt'
  ];

  // Dynamic filter matching
  const matchingProducts = query.trim() === '' 
    ? [] 
    : PRODUCTS.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        );
      }).slice(0, 6);

  const handleSelectProduct = (product: Product) => {
    addRecentSearch(query.trim() || product.name);
    setSearchModalOpen(false);
    openProductDetails(product);
  };

  const handleSearchTerm = (term: string) => {
    addRecentSearch(term);
    updateFilter('searchQuery', term);
    updateFilter('category', 'All');
    setSearchModalOpen(false);
    setActiveView('shop');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      handleSearchTerm(query.trim());
    } else if (e.key === 'Escape') {
      setSearchModalOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 bg-black/85 backdrop-blur-md flex justify-center items-start animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div 
        onClick={() => setSearchModalOpen(false)} 
        className="fixed inset-0" 
      />

      <div className="relative w-full max-w-3xl bg-[#0c0c0c] rounded-xl border border-zinc-800 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-zinc-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#c5a059] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            id="search-modal-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search shirts, jackets, footwear, luxury suits..."
            className="flex-1 bg-transparent text-base sm:text-lg text-white placeholder-zinc-500 focus:outline-none font-light"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setSearchModalOpen(false)}
            className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-white"
          >
            ESC
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          
          {/* Live Search Results */}
          {query.trim() !== '' && (
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                <span className="font-light">Matching Menswear ({matchingProducts.length})</span>
                {matchingProducts.length > 0 && (
                  <button
                    onClick={() => handleSearchTerm(query)}
                    className="text-[#c5a059] hover:underline flex items-center gap-1 font-bold text-xs uppercase tracking-wider"
                  >
                    View all results <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              {matchingProducts.length === 0 ? (
                <div className="py-8 text-center text-zinc-400 text-sm font-light">
                  No luxury apparel matched "{query}". Try searching by brand (e.g. Hugo Boss, Calvin Klein) or category.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matchingProducts.map((p) => (
                    <div
                      key={p.id}
                      id={`search-result-${p.id}`}
                      onClick={() => handleSelectProduct(p)}
                      className="p-3 rounded-lg bg-[#0a0a0a] hover:bg-zinc-900 border border-zinc-800 hover:border-[#c5a059]/40 transition-all flex items-center gap-3 cursor-pointer group"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-14 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-[#c5a059]">{p.brand}</span>
                        <h4 className="text-xs font-medium text-white group-hover:text-[#c5a059] transition-colors truncate">
                          {p.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-medium text-white">₹{p.price.toLocaleString('en-IN')}</span>
                          {p.originalPrice > p.price && (
                            <span className="text-[10px] text-zinc-500 line-through">₹{p.originalPrice}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Recent Searches */}
          {recentSearches.length > 0 && query.trim() === '' && (
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                <span className="flex items-center gap-1.5 font-medium text-zinc-300">
                  <Clock className="w-3.5 h-3.5 text-[#c5a059]" /> Recent Searches
                </span>
                <button
                  onClick={clearRecentSearches}
                  className="text-zinc-500 hover:text-[#ff4e4e] text-[11px]"
                >
                  Clear History
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSearchTerm(term)}
                    className="px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-300 hover:text-[#c5a059] border border-zinc-800 transition-colors flex items-center gap-1.5"
                  >
                    <span>{term}</span>
                    <ArrowRight className="w-3 h-3 opacity-50" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular Searches */}
          {query.trim() === '' && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-3">
                <TrendingUp className="w-3.5 h-3.5 text-[#c5a059]" /> Popular & Trending Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSearchTerm(term)}
                    className="px-3.5 py-1.5 rounded bg-[#c5a059]/10 hover:bg-[#c5a059] text-xs font-medium text-[#c5a059] hover:text-black border border-[#c5a059]/30 transition-all cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Curated Products */}
          {query.trim() === '' && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" /> Recommended Atelier Pieces
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRODUCTS.slice(0, 3).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleSelectProduct(p)}
                    className="p-2.5 rounded-lg bg-[#0a0a0a] hover:bg-zinc-900 border border-zinc-800 transition-all flex items-center gap-2.5 cursor-pointer group"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-12 aspect-[3/4] object-cover rounded bg-black flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-[#c5a059]">{p.brand}</span>
                      <h4 className="text-[11px] font-medium text-white group-hover:text-[#c5a059] truncate">
                        {p.name}
                      </h4>
                      <span className="text-xs font-medium text-white">₹{p.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
