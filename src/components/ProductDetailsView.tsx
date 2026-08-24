import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  Check, 
  Ruler, 
  Share2, 
  ChevronRight,
  Info,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductSize, ProductColor, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export const ProductDetailsView: React.FC = () => {
  const { 
    selectedProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setActiveView, 
    openProductDetails 
  } = useShop();

  const product = selectedProduct || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'care' | 'shipping'>('details');

  const inWishlist = isInWishlist(product.id);

  // Recommendations: products from same category or brand, excluding current
  const relatedProducts = PRODUCTS
    .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
    .slice(0, 4);

  const handleCheckDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length === 6) {
      setDeliveryResult(`Guaranteed Express Delivery by ${new Date(Date.now() + 86400000 * 2).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} to PIN ${pincode}`);
    } else {
      setDeliveryResult('Please enter a valid 6-digit Indian PIN code.');
    }
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setActiveView('checkout');
  };

  return (
    <div id="product-details-view" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb & Back Navigation */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-zinc-800 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <button 
            id="product-back-btn"
            onClick={() => setActiveView('shop')}
            className="hover:text-white flex items-center gap-1 text-[#c5a059] font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
          </button>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-zinc-200 truncate max-w-xs">{product.name}</span>
        </div>

        <button 
          onClick={() => {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(window.location.href);
              alert('Link copied to clipboard');
            }
          }}
          className="hover:text-white flex items-center gap-1.5 text-zinc-400 cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Share</span>
        </button>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        
        {/* Left: Gallery & Thumbnails (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          
          {/* Thumbnails list */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto sm:max-h-[620px] pb-2 sm:pb-0">
            {product.images.map((imgUrl, idx) => (
              <button
                key={idx}
                id={`thumb-${product.id}-${idx}`}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-16 sm:w-20 aspect-[3/4] flex-shrink-0 rounded overflow-hidden border transition-all cursor-pointer ${
                  activeImageIndex === idx 
                    ? 'border-[#c5a059] ring-1 ring-[#c5a059]' 
                    : 'border-zinc-800 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Featured Large Image View */}
          <div className="flex-1 relative aspect-[3/4] rounded-xl overflow-hidden bg-black border border-zinc-800 shadow-2xl group">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top filter brightness-[0.95] group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Discount Badge */}
            {product.discountPercent > 0 && (
              <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded bg-[#ff4e4e] text-white text-[10px] font-bold tracking-widest uppercase shadow-lg">
                {product.discountPercent}% OFF
              </div>
            )}

            {/* In stock badge */}
            <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 rounded bg-black/80 backdrop-blur-md border border-zinc-800 text-xs text-zinc-300 flex items-center gap-1.5 font-light">
              <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
              <span>In Stock — Ready for Express Dispatch</span>
            </div>
          </div>

        </div>

        {/* Right: Product Purchase Configurator (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          
          <div>
            {/* Brand + Rating */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#c5a059]">
                {product.brand}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#c5a059] font-medium bg-[#c5a059]/10 px-2.5 py-1 rounded border border-[#c5a059]/20">
                <Star className="w-3.5 h-3.5 fill-[#c5a059]" />
                <span>{product.rating}</span>
                <span className="text-zinc-500 font-light">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Product Title */}
            <h1 className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Price Section */}
            <div className="mt-4 flex items-baseline gap-3 pb-5 border-b border-zinc-800">
              <span className="text-3xl font-light text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-base text-zinc-500 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-xs text-[#c5a059] font-light">
                (Inclusive of all luxury duties & taxes)
              </span>
            </div>

            {/* Short Description */}
            <p className="mt-4 text-sm text-zinc-400 font-light leading-relaxed">
              {product.description}
            </p>

            {/* Color Chooser */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-300 mb-2.5">
                <span>COLOR: <strong className="text-white ml-1 font-semibold">{selectedColor.name}</strong></span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      id={`detail-color-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        setSelectedColor(color);
                        if (color.imageIndex !== undefined && product.images[color.imageIndex]) {
                          setActiveImageIndex(color.imageIndex);
                        }
                      }}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded border text-xs transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-[#c5a059] bg-[#c5a059]/10 text-white font-medium ring-1 ring-[#c5a059]' 
                          : 'border-zinc-800 text-zinc-400 hover:border-zinc-700 bg-black'
                      }`}
                    >
                      <span 
                        className="w-3.5 h-3.5 rounded-full border border-white/30" 
                        style={{ backgroundColor: color.hex }} 
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Chooser with Size Guide modal trigger */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-300 mb-2.5">
                <span>SELECT SIZE: <strong className="text-white ml-1 font-semibold">{selectedSize}</strong></span>
                <button
                  id="open-size-guide-btn"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs text-[#c5a059] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      id={`detail-size-${size.toLowerCase()}`}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded font-bold text-xs border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#c5a059] text-black border-[#c5a059] shadow-lg'
                          : 'bg-black border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Quantity:
              </span>
              <div className="flex items-center bg-black rounded border border-zinc-800 p-1">
                <button
                  id="qty-minus-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-900 text-base font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-white text-sm">
                  {quantity}
                </span>
                <button
                  id="qty-plus-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-900 text-base font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Main CTAs: Add to Cart, Buy Now, Wishlist */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3">
                <button
                  id="detail-add-to-bag-btn"
                  onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
                  className="flex-1 py-4 rounded bg-[#c5a059] hover:brightness-110 text-black font-bold text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  id="detail-wishlist-toggle-btn"
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 rounded border transition-all cursor-pointer ${
                    inWishlist
                      ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                      : 'bg-black border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-400 text-rose-400' : ''}`} />
                </button>
              </div>

              <button
                id="detail-buy-now-btn"
                onClick={handleBuyNow}
                className="w-full py-3.5 rounded bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-widest border border-zinc-800 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[#c5a059]" />
                <span>Instant Buy Now</span>
              </button>
            </div>

            {/* Pincode & Delivery Checker */}
            <div className="mt-8 p-4 rounded-xl bg-[#0c0c0c] border border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <Truck className="w-4 h-4 text-[#c5a059]" />
                <span>Delivery & Atelier Shipping Estimation</span>
              </div>
              <form onSubmit={handleCheckDelivery} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 6-digit Pincode (e.g. 110001)"
                  value={pincode}
                  maxLength={6}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 px-3 py-2 rounded bg-black border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                />
                <button
                  type="submit"
                  id="pincode-check-btn"
                  className="px-4 py-2 rounded bg-zinc-900 hover:bg-zinc-800 text-xs font-bold text-white transition-colors cursor-pointer border border-zinc-700"
                >
                  Check
                </button>
              </form>
              {deliveryResult && (
                <p className="mt-2 text-xs text-[#c5a059] font-medium animate-in fade-in duration-200">
                  {deliveryResult}
                </p>
              )}
            </div>

            {/* Specifications Accordion Tabs */}
            <div className="mt-6 border-t border-zinc-800 pt-6">
              <div className="flex items-center gap-4 text-xs font-semibold pb-3 border-b border-zinc-800/80">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 border-b-2 transition-all cursor-pointer uppercase tracking-wider text-[11px] ${
                    activeTab === 'details' ? 'border-[#c5a059] text-white' : 'border-transparent text-zinc-400'
                  }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`pb-2 border-b-2 transition-all cursor-pointer uppercase tracking-wider text-[11px] ${
                    activeTab === 'care' ? 'border-[#c5a059] text-white' : 'border-transparent text-zinc-400'
                  }`}
                >
                  Fabric & Care
                </button>
                <button
                  onClick={() => setActiveTab('shipping')}
                  className={`pb-2 border-b-2 transition-all cursor-pointer uppercase tracking-wider text-[11px] ${
                    activeTab === 'shipping' ? 'border-[#c5a059] text-white' : 'border-transparent text-zinc-400'
                  }`}
                >
                  Returns & Guarantee
                </button>
              </div>

              <div className="py-4 text-xs text-zinc-300 space-y-2 font-light">
                {activeTab === 'details' && (
                  <div className="grid grid-cols-2 gap-y-2 text-xs">
                    <span className="text-zinc-500">Material:</span>
                    <span className="text-white font-medium">{product.details.material}</span>
                    <span className="text-zinc-500">Fit:</span>
                    <span className="text-white font-medium">{product.details.fit}</span>
                    <span className="text-zinc-500">Origin:</span>
                    <span className="text-white font-medium">{product.details.origin}</span>
                    <span className="text-zinc-500">SKU Reference:</span>
                    <span className="text-zinc-400">{product.details.sku}</span>
                  </div>
                )}
                {activeTab === 'care' && (
                  <p className="leading-relaxed text-zinc-400">
                    {product.details.care}. For extended preservation of garment texture and color vibrancy, avoid harsh industrial detergents.
                  </p>
                )}
                {activeTab === 'shipping' && (
                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 text-zinc-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#c5a059]" /> 15-Day complimentary doorstep return and exchange window.
                    </p>
                    <p className="flex items-center gap-1.5 text-zinc-300">
                      <Truck className="w-3.5 h-3.5 text-[#c5a059]" /> Free insured shipping on all orders over ₹1,999.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* "You May Also Like" Recommendation Carousel/Grid */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-12 border-t border-zinc-800">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a059]">
                Atelier Pairing
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-light text-white mt-1">
                You May Also Like
              </h2>
            </div>
            <button
              onClick={() => setActiveView('shop')}
              className="text-xs font-bold uppercase tracking-wider text-[#c5a059] hover:underline"
            >
              View More Styles
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0c0c0c] rounded-xl max-w-lg w-full p-6 border border-zinc-800 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2 font-display text-base font-medium text-white">
                <Ruler className="w-5 h-5 text-[#c5a059]" />
                <span>MENZO Tailoring Size Guide</span>
              </div>
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="text-zinc-400 hover:text-white text-sm cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="py-4 overflow-x-auto">
              <table className="w-full text-left text-xs text-zinc-300">
                <thead>
                  <tr className="border-b border-zinc-800 text-white font-semibold">
                    <th className="py-2">Size</th>
                    <th className="py-2">Chest (in)</th>
                    <th className="py-2">Waist (in)</th>
                    <th className="py-2">Shoulder (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  <tr><td className="py-2 font-bold text-[#c5a059]">XS</td><td>36</td><td>30</td><td>16.5</td></tr>
                  <tr><td className="py-2 font-bold text-[#c5a059]">S</td><td>38</td><td>32</td><td>17.0</td></tr>
                  <tr><td className="py-2 font-bold text-[#c5a059]">M</td><td>40</td><td>34</td><td>17.5</td></tr>
                  <tr><td className="py-2 font-bold text-[#c5a059]">L</td><td>42</td><td>36</td><td>18.0</td></tr>
                  <tr><td className="py-2 font-bold text-[#c5a059]">XL</td><td>44</td><td>38</td><td>18.7</td></tr>
                  <tr><td className="py-2 font-bold text-[#c5a059]">XXL</td><td>46</td><td>40</td><td>19.5</td></tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-zinc-400 italic font-light">
              *All garments are crafted following traditional European sartorial proportions. For relaxed styling, consider sizing up.
            </p>

            <div className="mt-6">
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="w-full py-3 rounded bg-[#c5a059] text-black font-bold text-xs uppercase tracking-widest cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
