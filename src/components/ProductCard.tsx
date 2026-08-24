import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, 
  Eye, 
  ShoppingBag, 
  Star, 
  Check, 
  Sparkles,
  Zap
} from 'lucide-react';
import { Product, ProductSize, ProductColor } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  featuredBadge?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featuredBadge }) => {
  const { 
    openProductDetails, 
    openQuickView, 
    addToCart, 
    toggleWishlist, 
    isInWishlist 
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0]);
  const [showQuickSizes, setShowQuickSizes] = useState(false);

  const inWishlist = isInWishlist(product.id);

  // Active displayed image based on color index or hover
  const activeImage = isHovered && product.images.length > 1
    ? product.images[1]
    : (selectedColor.imageIndex !== undefined && product.images[selectedColor.imageIndex])
      ? product.images[selectedColor.imageIndex]
      : product.images[0];

  const handleQuickAdd = (e: React.MouseEvent, size: ProductSize) => {
    e.stopPropagation();
    addToCart(product, size, selectedColor, 1);
    setShowQuickSizes(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowQuickSizes(false);
      }}
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-[#0c0c0c] rounded-xl overflow-hidden border border-zinc-800 hover:border-[#c5a059] transition-all duration-300"
    >
      {/* Media Container */}
      <div 
        onClick={() => openProductDetails(product)}
        className="relative aspect-[3/4] overflow-hidden bg-zinc-900 cursor-pointer"
      >
        {/* Primary / Secondary Transition Image */}
        <img
          src={activeImage}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 filter brightness-[0.92] group-hover:brightness-100"
          loading="lazy"
        />

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-40 group-hover:opacity-60 transition-opacity" />

        {/* Top Badges (Brand, Discount, New/Featured) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded bg-[#ff4e4e] text-white text-[9px] font-extrabold uppercase tracking-widest shadow-md">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2 py-0.5 rounded bg-white text-black text-[9px] font-extrabold uppercase tracking-widest shadow-md">
              NEW DROP
            </span>
          )}
          {featuredBadge && (
            <span className="px-2 py-0.5 rounded bg-[#0c0c0c] text-[#c5a059] border border-[#c5a059]/40 text-[9px] font-bold uppercase tracking-widest">
              {featuredBadge}
            </span>
          )}
        </div>

        {/* Top Right Wishlist Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 z-20 cursor-pointer ${
            inWishlist 
              ? 'bg-[#ff4e4e] text-white shadow-lg' 
              : 'bg-black/60 hover:bg-black text-zinc-300 hover:text-white border border-zinc-700'
          }`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 transition-transform active:scale-125 ${inWishlist ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Overlay Button */}
        <div className="absolute inset-x-3 bottom-14 z-20 hidden group-hover:flex items-center justify-center animate-in fade-in slide-in-from-bottom-2 duration-200">
          <button
            id={`quick-view-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="w-full py-2.5 px-3 rounded-lg bg-white hover:bg-[#c5a059] text-black text-[10px] font-bold uppercase tracking-widest shadow-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Quick Add To Bag Bar / Size Drawer Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          {showQuickSizes ? (
            <div 
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0c0c0c] border-t border-zinc-800 p-2.5 flex flex-col gap-1.5 animate-in slide-in-from-bottom-2 duration-200"
            >
              <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-zinc-400">
                <span>SELECT SIZE:</span>
                <button 
                  onClick={() => setShowQuickSizes(false)}
                  className="text-zinc-500 hover:text-white"
                >
                  Cancel
                </button>
              </div>
              <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    id={`quick-size-${product.id}-${s}`}
                    onClick={(e) => handleQuickAdd(e, s)}
                    className="flex-1 min-w-[32px] py-1.5 text-center text-xs font-bold rounded bg-zinc-800 hover:bg-[#c5a059] hover:text-black text-white transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                setShowQuickSizes(true);
              }}
              className="w-full py-2.5 bg-zinc-900 group-hover:bg-[#c5a059] text-zinc-300 group-hover:text-black font-bold text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Content Details */}
      <div 
        onClick={() => openProductDetails(product)}
        className="p-4 flex-1 flex flex-col justify-between cursor-pointer"
      >
        <div>
          {/* Brand & Rating Row */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a059]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#c5a059]">
              <Star className="w-3 h-3 fill-[#c5a059]" />
              <span>{product.rating}</span>
              <span className="text-zinc-500 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="text-xs sm:text-sm font-medium text-white group-hover:text-[#c5a059] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </div>

        <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
          
          {/* Price Display */}
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-bold text-white">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-zinc-500 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1"
          >
            {product.colors.map((c) => (
              <button
                key={c.name}
                id={`color-swatch-${product.id}-${c.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedColor(c)}
                className={`w-3 h-3 rounded-full border transition-all ${
                  selectedColor.name === c.name 
                    ? 'ring-2 ring-[#c5a059] scale-110 border-white' 
                    : 'border-zinc-700 hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
                aria-label={`Color ${c.name}`}
              />
            ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
};
