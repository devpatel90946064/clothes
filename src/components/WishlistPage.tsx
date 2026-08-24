import React from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2,
  Package
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const WishlistPage: React.FC = () => {
  const { 
    wishlist, 
    removeFromWishlist, 
    moveToCart, 
    setActiveView, 
    openProductDetails 
  } = useShop();

  if (wishlist.length === 0) {
    return (
      <div id="wishlist-empty-view" className="py-20 max-w-lg mx-auto px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 mx-auto mb-6">
          <Heart className="w-10 h-10 text-[#ff4e4e]" />
        </div>
        <h1 className="text-3xl font-display font-light text-white mb-3">
          Your Wishlist is Empty
        </h1>
        <p className="text-zinc-400 text-sm max-w-md mx-auto mb-8 font-light">
          Save your favorite designer apparel, leather boots, and accessories to keep track of seasonal availability and drops.
        </p>
        <button
          onClick={() => setActiveView('shop')}
          className="px-8 py-4 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <span>Explore Runway Collections</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const handleMoveAllToBag = () => {
    wishlist.forEach((item) => {
      moveToCart(item.productId);
    });
  };

  return (
    <div id="wishlist-page" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-zinc-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
            <button onClick={() => setActiveView('home')} className="hover:text-white">Home</button>
            <span>/</span>
            <span className="text-[#c5a059]">Saved Wishlist</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
            Curated Wishlist ({wishlist.length} Items)
          </h1>
        </div>

        <button
          id="wishlist-move-all-btn"
          onClick={handleMoveAllToBag}
          className="px-5 py-2.5 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2 shadow-lg cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Move All To Shopping Bag</span>
        </button>
      </div>

      {/* Wishlist Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {wishlist.map((item) => {
          const product = item.product;
          return (
            <div
              key={product.id}
              id={`wishlist-card-${product.id}`}
              className="group relative bg-[#0c0c0c] rounded-xl overflow-hidden border border-zinc-800 hover:border-[#c5a059]/40 shadow-lg flex flex-col justify-between transition-all"
            >
              {/* Media Image */}
              <div 
                onClick={() => openProductDetails(product)}
                className="relative aspect-[3/4] overflow-hidden bg-black cursor-pointer"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Remove Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWishlist(product.id);
                  }}
                  className="absolute top-3 right-3 p-2 rounded bg-black/70 hover:bg-[#ff4e4e] text-white backdrop-blur-md transition-colors cursor-pointer border border-zinc-700"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* In stock badge */}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md border border-zinc-800 text-[9px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>In Stock</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#c5a059]">
                    {product.brand}
                  </span>
                  <h3 
                    onClick={() => openProductDetails(product)}
                    className="text-xs sm:text-sm font-medium text-white group-hover:text-[#c5a059] transition-colors line-clamp-2 mt-0.5 cursor-pointer"
                  >
                    {product.name}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/80 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-semibold text-white">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-zinc-500 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <button
                    id={`wishlist-move-bag-${product.id}`}
                    onClick={() => moveToCart(product.id)}
                    className="w-full py-2.5 rounded bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-zinc-200 font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-zinc-800 hover:border-[#c5a059]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
