import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  ChevronDown, 
  Check, 
  Sparkles,
  Tag
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductSize } from '../types';

export const FilterSidebar: React.FC = () => {
  const { filters, setFilters, updateFilter, resetFilters } = useShop();

  const categories = [
    'All',
    'T-Shirts',
    'Shirts',
    'Jeans',
    'Trousers',
    'Jackets',
    'Hoodies',
    'Shoes',
    'Watches',
    'Sunglasses',
    'Accessories'
  ];

  const brands = [
    'Hugo Boss',
    'Ralph Lauren',
    'Calvin Klein',
    "Levi's",
    'Nike',
    'Adidas',
    'Tommy Hilfiger',
    'Puma',
    'Armani Exchange',
    'MENZO Atelier'
  ];

  const sizes: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const colors = [
    { name: 'Black', hex: '#111111' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Blue', hex: '#234a78' },
    { name: 'Grey', hex: '#7a7e85' },
    { name: 'Beige', hex: '#d4c4a8' },
    { name: 'Brown', hex: '#523420' }
  ];

  const priceRanges = [
    { label: 'All Prices', min: 0, max: 50000 },
    { label: 'Under ₹999', min: 0, max: 999 },
    { label: '₹999 – ₹1,999', min: 999, max: 1999 },
    { label: '₹2,000 – ₹4,999', min: 2000, max: 4999 },
    { label: '₹5,000+', min: 5000, max: 50000 }
  ];

  const toggleBrand = (b: string) => {
    const exists = filters.brands.includes(b);
    if (exists) {
      updateFilter('brands', filters.brands.filter((item) => item !== b));
    } else {
      updateFilter('brands', [...filters.brands, b]);
    }
  };

  const toggleSize = (s: ProductSize) => {
    const exists = filters.sizes.includes(s);
    if (exists) {
      updateFilter('sizes', filters.sizes.filter((item) => item !== s));
    } else {
      updateFilter('sizes', [...filters.sizes, s]);
    }
  };

  const toggleColor = (c: string) => {
    const exists = filters.colors.includes(c);
    if (exists) {
      updateFilter('colors', filters.colors.filter((item) => item !== c));
    } else {
      updateFilter('colors', [...filters.colors, c]);
    }
  };

  const isPriceSelected = (min: number, max: number) => {
    return filters.priceRange[0] === min && filters.priceRange[1] === max;
  };

  const activeFiltersCount = 
    (filters.category !== 'All' ? 1 : 0) +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000 ? 1 : 0) +
    (filters.onlyDiscounted ? 1 : 0) +
    (filters.onlyInStock ? 1 : 0);

  return (
    <aside 
      id="product-filters-sidebar"
      className="w-full bg-[#0c0c0c] rounded-xl p-5 sm:p-6 border border-zinc-800 space-y-6 text-sm"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-2 font-display text-sm uppercase tracking-wider font-bold text-white">
          <Filter className="w-4 h-4 text-[#c5a059]" />
          <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
        </div>
        {activeFiltersCount > 0 && (
          <button
            id="reset-all-filters-btn"
            onClick={resetFilters}
            className="text-[10px] uppercase font-bold tracking-widest text-[#c5a059] hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Category Section */}
      <div>
        <h4 className="font-bold text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Categories
        </h4>
        <div className="space-y-1 max-h-52 overflow-y-auto pr-1">
          {categories.map((cat) => {
            const isSelected = filters.category === cat;
            return (
              <button
                key={cat}
                id={`filter-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => updateFilter('category', cat)}
                className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#c5a059]/15 text-[#c5a059] font-bold border border-[#c5a059]/30'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#c5a059]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Section */}
      <div className="pt-4 border-t border-zinc-800">
        <h4 className="font-bold text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Designer Brands
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {brands.map((brand) => {
            const isChecked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                id={`filter-brand-${brand.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                className="flex items-center gap-2.5 px-1 py-1 text-xs text-zinc-400 hover:text-white cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleBrand(brand)}
                  className="w-3.5 h-3.5 rounded border-zinc-700 bg-black text-[#c5a059] focus:ring-0 focus:ring-offset-0"
                />
                <span className={isChecked ? 'font-semibold text-[#c5a059]' : ''}>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Size Selector */}
      <div className="pt-4 border-t border-zinc-800">
        <h4 className="font-bold text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Sizes
        </h4>
        <div className="grid grid-cols-3 gap-1.5">
          {sizes.map((s) => {
            const isSelected = filters.sizes.includes(s);
            return (
              <button
                key={s}
                id={`filter-size-${s.toLowerCase()}`}
                onClick={() => toggleSize(s)}
                className={`py-1.5 text-center text-[10px] font-bold rounded border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#c5a059] text-black border-[#c5a059] shadow-sm'
                    : 'bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:border-[#c5a059] hover:text-white'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Palette Filter */}
      <div className="pt-4 border-t border-zinc-800">
        <h4 className="font-bold text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Colors
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {colors.map((c) => {
            const isSelected = filters.colors.includes(c.name);
            return (
              <button
                key={c.name}
                id={`filter-color-${c.name.toLowerCase()}`}
                onClick={() => toggleColor(c.name)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#c5a059]/20 border-[#c5a059] text-white font-semibold'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/30"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="pt-4 border-t border-zinc-800">
        <h4 className="font-bold text-[11px] uppercase tracking-widest text-zinc-500 mb-3">
          Price Range
        </h4>
        <div className="space-y-1">
          {priceRanges.map((range) => {
            const selected = isPriceSelected(range.min, range.max);
            return (
              <button
                key={range.label}
                id={`filter-price-${range.min}-${range.max}`}
                onClick={() => updateFilter('priceRange', [range.min, range.max])}
                className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between cursor-pointer ${
                  selected
                    ? 'bg-[#c5a059]/15 text-[#c5a059] font-bold border border-[#c5a059]/30'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <span>{range.label}</span>
                {selected && <Check className="w-3.5 h-3.5 text-[#c5a059]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Toggle Checks (On Sale / In Stock) */}
      <div className="pt-4 border-t border-zinc-800 space-y-2">
        <label className="flex items-center justify-between text-xs text-zinc-400 hover:text-white cursor-pointer">
          <span className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#ff4e4e]" /> On Sale / Discounted
          </span>
          <input
            type="checkbox"
            checked={filters.onlyDiscounted}
            onChange={(e) => updateFilter('onlyDiscounted', e.target.checked)}
            className="w-3.5 h-3.5 rounded border-zinc-700 bg-black text-[#c5a059] focus:ring-0"
          />
        </label>

        <label className="flex items-center justify-between text-xs text-zinc-400 hover:text-white cursor-pointer">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" /> In Stock Only
          </span>
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={(e) => updateFilter('onlyInStock', e.target.checked)}
            className="w-3.5 h-3.5 rounded border-zinc-700 bg-black text-[#c5a059] focus:ring-0"
          />
        </label>
      </div>

    </aside>
  );
};
