import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Heart, 
  ArrowRight, 
  Truck, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductColor, ProductSize } from '../types';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    closeQuickView, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    openProductDetails 
  } = useShop();

  if (!quickViewProduct) return null;

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(quickViewProduct.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(quickViewProduct.colors[0]);
  const [quantity, setQuantity] = useState(1);

  const inWishlist = isInWishlist(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    closeQuickView();
  };

  const handleViewFull = () => {
    closeQuickView();
    openProductDetails(quickViewProduct);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 bg-black/85 backdrop-blur-md flex justify-center items-center animate-in fade-in duration-200">
      
      {/* Backdrop click */}
      <div onClick={closeQuickView} className="fixed inset-0" />

      <div className="relative w-full max-w-4xl bg-[#0c0c0c] rounded-xl border border-zinc-800 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          id="close-quickview-btn"
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 p-2 rounded bg-black/70 hover:bg-zinc-800 text-white backdrop-blur-md transition-colors cursor-pointer border border-zinc-700"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Product Media Column */}
          <div className="relative aspect-[3/4] md:aspect-auto bg-black">
            <img
              src={quickViewProduct.images[activeImgIdx] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover object-top"
            />
            {quickViewProduct.discountPercent > 0 && (
              <div className="absolute top-4 left-4 px-2 py-0.5 rounded bg-[#ff4e4e] text-white text-[9px] font-bold uppercase tracking-wider">
                {quickViewProduct.discountPercent}% OFF
              </div>
            )}

            {/* Thumbnail switcher */}
            {quickViewProduct.images.length > 1 && (
              <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto">
                {quickViewProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-12 aspect-[3/4] rounded overflow-hidden border flex-shrink-0 cursor-pointer ${
                      activeImgIdx === idx ? 'border-[#c5a059]' : 'border-zinc-800 opacity-60'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Configurator Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold uppercase tracking-widest text-[#c5a059] text-[10px]">
                  {quickViewProduct.brand}
                </span>
                <div className="flex items-center gap-1 text-[#c5a059] font-medium text-xs">
                  <Star className="w-3.5 h-3.5 fill-[#c5a059]" />
                  <span>{quickViewProduct.rating}</span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-display font-light text-white leading-snug">
                {quickViewProduct.name}
              </h2>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-3 pb-4 border-b border-zinc-800">
                <span className="text-2xl font-light text-white">
                  ₹{quickViewProduct.price.toLocaleString('en-IN')}
                </span>
                {quickViewProduct.originalPrice > quickViewProduct.price && (
                  <span className="text-sm text-zinc-500 line-through">
                    ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs text-zinc-400 line-clamp-3 leading-relaxed font-light">
                {quickViewProduct.description}
              </p>

              {/* Color Chooser */}
              <div className="mt-5">
                <span className="text-xs font-medium text-zinc-300 block mb-2">
                  Color: <strong className="text-[#c5a059] ml-1">{selectedColor.name}</strong>
                </span>
                <div className="flex gap-2">
                  {quickViewProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColor(c);
                        if (c.imageIndex !== undefined && quickViewProduct.images[c.imageIndex]) {
                          setActiveImgIdx(c.imageIndex);
                        }
                      }}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs cursor-pointer ${
                        selectedColor.name === c.name
                          ? 'border-[#c5a059] bg-[#c5a059]/15 text-white font-medium'
                          : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: c.hex }} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Chooser */}
              <div className="mt-5">
                <span className="text-xs font-medium text-zinc-300 block mb-2">
                  Size: <strong className="text-[#c5a059] ml-1">{selectedSize}</strong>
                </span>
                <div className="grid grid-cols-6 gap-2">
                  {quickViewProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`py-1.5 rounded font-bold text-xs border cursor-pointer transition-all ${
                        selectedSize === s
                          ? 'bg-[#c5a059] text-black border-[#c5a059]'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-[#c5a059] hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  id="quickview-add-cart-btn"
                  onClick={handleAdd}
                  className="flex-1 py-3 rounded bg-[#c5a059] hover:brightness-110 text-black font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`p-3 rounded border cursor-pointer ${
                    inWishlist
                      ? 'bg-[#ff4e4e]/10 border-[#ff4e4e]/40 text-[#ff4e4e]'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#ff4e4e]' : ''}`} />
                </button>
              </div>

              <button
                id="quickview-full-details-btn"
                onClick={handleViewFull}
                className="w-full py-2 text-center text-xs uppercase font-bold tracking-wider text-[#c5a059] hover:text-white flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <span>View Full Specifications & Sizing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
