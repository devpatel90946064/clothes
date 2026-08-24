import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  ChevronDown, 
  X, 
  Sparkles, 
  RotateCcw,
  Grid3X3,
  LayoutGrid
} from 'lucide-react';
import { FilterSidebar } from './FilterSidebar';
import { ProductCard } from './ProductCard';
import { useShop } from '../context/ShopContext';

export const ShopCatalogView: React.FC = () => {
  const { 
    filteredProducts, 
    filters, 
    updateFilter, 
    resetFilters, 
    setActiveView 
  } = useShop();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<'normal' | 'dense'>('normal');

  const sortOptions = [
    { value: 'featured', label: 'Featured Drops' },
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Best Rated' },
    { value: 'best-selling', label: 'Best Selling' },
  ];

  const activeChips: { label: string; onRemove: () => void }[] = [];

  if (filters.category && filters.category !== 'All') {
    activeChips.push({
      label: `Category: ${filters.category}`,
      onRemove: () => updateFilter('category', 'All')
    });
  }

  filters.brands.forEach((b) => {
    activeChips.push({
      label: `Brand: ${b}`,
      onRemove: () => updateFilter('brands', filters.brands.filter((item) => item !== b))
    });
  });

  filters.sizes.forEach((s) => {
    activeChips.push({
      label: `Size: ${s}`,
      onRemove: () => updateFilter('sizes', filters.sizes.filter((item) => item !== s))
    });
  });

  filters.colors.forEach((c) => {
    activeChips.push({
      label: `Color: ${c}`,
      onRemove: () => updateFilter('colors', filters.colors.filter((item) => item !== c))
    });
  });

  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000) {
    activeChips.push({
      label: `Price: ₹${filters.priceRange[0]} - ₹${filters.priceRange[1]}`,
      onRemove: () => updateFilter('priceRange', [0, 50000])
    });
  }

  if (filters.onlyDiscounted) {
    activeChips.push({
      label: 'Discounted Only',
      onRemove: () => updateFilter('onlyDiscounted', false)
    });
  }

  if (filters.onlyInStock) {
    activeChips.push({
      label: 'In Stock Only',
      onRemove: () => updateFilter('onlyInStock', false)
    });
  }

  return (
    <div id="shop-catalog-view" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-zinc-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
            <button onClick={() => setActiveView('home')} className="hover:text-[#c5a059] transition-colors">
              Home
            </button>
            <span>/</span>
            <span className="text-[#c5a059]">Shop Collections</span>
            {filters.category !== 'All' && (
              <>
                <span>/</span>
                <span className="text-zinc-200">{filters.category}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
            {filters.category === 'All' ? "Men's Luxury Marketplace" : `${filters.category} Collection`}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-light">
            Showing <strong className="text-white font-medium">{filteredProducts.length}</strong> authenticated luxury apparel pieces
          </p>
        </div>

        {/* Sort and View Toggle Controls */}
        <div className="flex items-center gap-3">
          
          {/* Mobile Filter Button */}
          <button
            id="mobile-filter-open-btn"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold flex items-center gap-2 border border-zinc-800 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Filters {activeChips.length > 0 && `(${activeChips.length})`}</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative flex items-center bg-[#0c0c0c] rounded-lg border border-zinc-800 px-3 py-2">
            <span className="text-xs text-zinc-400 mr-2 hidden sm:inline">Sort by:</span>
            <select
              id="shop-sort-dropdown"
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value as any)}
              aria-label="Sort products by"
              className="bg-transparent text-xs text-white font-semibold focus:outline-none cursor-pointer pr-4"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#0c0c0c] text-white">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Layout density toggles */}
          <div className="hidden sm:flex items-center gap-1 bg-[#0c0c0c] rounded-lg border border-zinc-800 p-1">
            <button
              onClick={() => setGridCols('normal')}
              aria-label="Spacious 3-column view"
              className={`p-1.5 rounded transition-colors ${
                gridCols === 'normal' ? 'bg-[#c5a059] text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridCols('dense')}
              aria-label="Compact 4-column view"
              className={`p-1.5 rounded transition-colors ${
                gridCols === 'dense' ? 'bg-[#c5a059] text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Active Filter Chips Row */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6 animate-in fade-in duration-200">
          <span className="text-xs text-zinc-400 font-medium mr-1">Active filters:</span>
          {activeChips.map((chip, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#c5a059]/15 border border-[#c5a059]/30 text-xs text-[#c5a059] font-medium"
            >
              <span>{chip.label}</span>
              <button
                onClick={chip.onRemove}
                className="hover:text-white p-0.5 rounded hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <button
            id="clear-all-chips-btn"
            onClick={resetFilters}
            className="text-xs text-[#ff4e4e] hover:underline ml-2 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Catalog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar (1 Col) */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-28">
            <FilterSidebar />
          </div>
        </div>

        {/* Products Grid (3 Cols) */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-[#0c0c0c] rounded-xl p-12 text-center border border-zinc-800 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 mb-4">
                <SlidersHorizontal className="w-8 h-8 text-[#c5a059]" />
              </div>
              <h3 className="text-xl font-display font-medium text-white mb-2">
                No matching apparel found
              </h3>
              <p className="text-sm text-zinc-400 max-w-md mb-6 font-light">
                Try adjusting your selected filters, expanding your price range, or searching for other luxury keywords.
              </p>
              <button
                id="empty-reset-filters-btn"
                onClick={resetFilters}
                className="px-6 py-2.5 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <div 
              className={`grid gap-4 sm:gap-6 ${
                gridCols === 'dense' 
                  ? 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="ml-auto w-full max-w-xs sm:max-w-sm h-full bg-[#0a0a0a] p-6 overflow-y-auto border-l border-zinc-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
                <span className="font-display font-bold text-white text-base">Filter Apparel</span>
                <button 
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterSidebar />
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-800">
              <button
                id="apply-mobile-filters-btn"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition-all"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
