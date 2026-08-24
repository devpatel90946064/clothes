import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { 
  Product, 
  ProductSize, 
  ProductColor, 
  CartItem, 
  WishlistItem, 
  FilterState, 
  Order, 
  ShippingAddress, 
  ToastMessage 
} from '../types';
import { PRODUCTS } from '../data/products';
import { OFFERS, OfferPromo } from '../data/offers';
import { INITIAL_ORDERS } from '../data/initialOrders';

export type ActiveView = 'home' | 'shop' | 'product-details' | 'cart' | 'checkout' | 'wishlist' | 'account' | 'order-success';

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  brands: [],
  sizes: [],
  colors: [],
  priceRange: [0, 20000],
  sortBy: 'featured',
  searchQuery: '',
  onlyDiscounted: false,
  onlyInStock: false
};

const DEFAULT_ADDRESS: ShippingAddress = {
  fullName: 'Devendra Sharma',
  phone: '+91 98765 43210',
  email: 'dev90946064@gmail.com',
  addressLine: 'Apt 1402, The Camellias, Golf Course Road',
  city: 'Gurugram',
  state: 'Haryana',
  pincode: '122002',
  addressType: 'Home'
};

interface ShopContextType {
  // Navigation & Views
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  navigateToCategory: (categoryName: string) => void;
  navigateToBrand: (brandName: string) => void;
  selectedProduct: Product | null;
  openProductDetails: (product: Product) => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size?: ProductSize, color?: ProductColor, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQty: number) => void;
  clearCart: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  appliedCoupon: OfferPromo | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  taxAmount: number;
  totalPrice: number;
  totalCartItemsCount: number;
  freeShippingThreshold: number;
  freeShippingProgress: number;

  // Wishlist
  wishlist: WishlistItem[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
  moveToCart: (productId: string, size?: ProductSize, color?: ProductColor) => void;

  // Search & Filtering
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  filteredProducts: Product[];
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;

  // Orders & Account
  orders: Order[];
  latestOrder: Order | null;
  placeOrder: (orderPayload: {
    address: ShippingAddress;
    paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Cash on Delivery';
    deliveryOption: 'Standard' | 'Express';
  }) => Order;
  selectedOrderForTracking: Order | null;
  setSelectedOrderForTracking: (order: Order | null) => void;
  user: {
    name: string;
    email: string;
    phone: string;
    tier: string;
    loyaltyPoints: number;
  };
  savedAddresses: ShippingAddress[];
  addSavedAddress: (addr: ShippingAddress) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(PRODUCTS[0]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Cart State with LocalStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('menzo_cart');
      return saved ? JSON.parse(saved) : [
        {
          id: 'prod-1-L-Onyx Black',
          product: PRODUCTS[0],
          selectedSize: 'L',
          selectedColor: PRODUCTS[0].colors[0],
          quantity: 1,
          addedAt: Date.now()
        }
      ];
    } catch {
      return [];
    }
  });

  // Wishlist State with LocalStorage
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('menzo_wishlist');
      return saved ? JSON.parse(saved) : [
        { productId: PRODUCTS[1].id, product: PRODUCTS[1], addedAt: Date.now() },
        { productId: PRODUCTS[5].id, product: PRODUCTS[5], addedAt: Date.now() }
      ];
    } catch {
      return [];
    }
  });

  // Applied Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<OfferPromo | null>(null);

  // Filters State
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Recent Searches
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('menzo_recent_searches');
      return saved ? JSON.parse(saved) : ['Leather Jacket', 'Oxford Shirt', 'Selvedge Jeans', 'Sneakers'];
    } catch {
      return ['Leather Jacket', 'Oxford Shirt', 'Selvedge Jeans', 'Sneakers'];
    }
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('menzo_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [latestOrder, setLatestOrder] = useState<Order | null>(null);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<Order | null>(null);

  // Saved Addresses
  const [savedAddresses, setSavedAddresses] = useState<ShippingAddress[]>([DEFAULT_ADDRESS]);

  // User Profile
  const [user] = useState({
    name: 'Devendra Sharma',
    email: 'dev90946064@gmail.com',
    phone: '+91 98765 43210',
    tier: 'MENZO Atelier VIP Platinum',
    loyaltyPoints: 1450
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('menzo_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('menzo_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('menzo_recent_searches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('menzo_orders', JSON.stringify(orders));
  }, [orders]);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  // Toast Helpers
  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Operations
  const addToCart = (
    product: Product, 
    size?: ProductSize, 
    color?: ProductColor, 
    quantity: number = 1
  ) => {
    const chosenSize: ProductSize = size || product.sizes[0] || 'M';
    const chosenColor: ProductColor = color || product.colors[0];
    const instanceId = `${product.id}-${chosenSize}-${chosenColor.name}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === instanceId);
      if (existing) {
        return prev.map((item) =>
          item.id === instanceId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        {
          id: instanceId,
          product,
          selectedSize: chosenSize,
          selectedColor: chosenColor,
          quantity,
          addedAt: Date.now()
        },
        ...prev
      ];
    });

    addToast({
      title: 'Added to Shopping Bag',
      message: `${product.name} (Size: ${chosenSize}, Color: ${chosenColor.name})`,
      type: 'cart',
      productImage: product.images[0]
    });
  };

  const removeFromCart = (cartItemId: string) => {
    const target = cart.find((i) => i.id === cartItemId);
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    if (target) {
      addToast({
        title: 'Removed from Bag',
        message: `${target.product.name} was removed`,
        type: 'info'
      });
    }
  };

  const updateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist Operations
  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.productId === productId);
  };

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      setWishlist((prev) => prev.filter((item) => item.productId !== product.id));
      addToast({
        title: 'Removed from Wishlist',
        message: `${product.name} was removed`,
        type: 'wishlist'
      });
    } else {
      setWishlist((prev) => [
        { productId: product.id, product, addedAt: Date.now() },
        ...prev
      ]);
      addToast({
        title: 'Added to Wishlist',
        message: `${product.name} saved to your curated list`,
        type: 'wishlist',
        productImage: product.images[0]
      });
    }
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.productId !== productId));
  };

  const moveToCart = (productId: string, size?: ProductSize, color?: ProductColor) => {
    const item = wishlist.find((w) => w.productId === productId);
    if (item) {
      addToCart(item.product, size, color, 1);
      removeFromWishlist(productId);
    }
  };

  // Coupon Logic
  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const clean = code.trim().toUpperCase();
    const found = OFFERS.find((o) => o.code === clean);
    if (!found) {
      return { success: false, message: 'Invalid or expired promotional code' };
    }

    if (found.minAmount && subtotal < found.minAmount) {
      return {
        success: false,
        message: `Code ${found.code} requires a minimum order value of ₹${found.minAmount}`
      };
    }

    setAppliedCoupon(found);
    addToast({
      title: 'Privilege Applied',
      message: `Coupon ${found.code} applied: ${found.title}`,
      type: 'coupon'
    });
    return { success: true, message: `Privilege voucher ${found.code} successfully applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast({
      title: 'Coupon Removed',
      message: 'Promotional discount was removed',
      type: 'info'
    });
  };

  // Calculation Metrics
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountType === 'percentage') {
      return Math.round((subtotal * appliedCoupon.discountValue) / 100);
    }
    return Math.min(appliedCoupon.discountValue, subtotal);
  }, [appliedCoupon, subtotal]);

  const freeShippingThreshold = 1999;
  const deliveryFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 150;
  const taxAmount = Math.round((subtotal - discountAmount) * 0.05); // 5% luxury apparel GST
  const totalPrice = Math.max(0, subtotal - discountAmount + deliveryFee + taxAmount);
  const totalCartItemsCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  // Search and Filter logic
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const addRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((t) => t.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 8);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  // Filtered Products computation
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category
      if (filters.category && filters.category !== 'All' && product.category !== filters.category) {
        return false;
      }
      // Brand
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }
      // Sizes
      if (filters.sizes.length > 0) {
        const hasSize = filters.sizes.some((s) => product.sizes.includes(s));
        if (!hasSize) return false;
      }
      // Colors
      if (filters.colors.length > 0) {
        const hasColor = filters.colors.some((colName) =>
          product.colors.some((c) => c.name.toLowerCase().includes(colName.toLowerCase()))
        );
        if (!hasColor) return false;
      }
      // Price
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }
      // Discount only
      if (filters.onlyDiscounted && product.discountPercent <= 0) {
        return false;
      }
      // In stock
      if (filters.onlyInStock && !product.inStock) {
        return false;
      }
      // Search
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesBrand = product.brand.toLowerCase().includes(q);
        const matchesCat = product.category.toLowerCase().includes(q);
        const matchesTags = product.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesBrand && !matchesCat && !matchesTags) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'best-selling':
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        case 'featured':
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [filters]);

  // Navigation Helpers
  const navigateToCategory = (categoryName: string) => {
    setFilters((prev) => ({
      ...prev,
      category: categoryName === 'All' ? 'All' : categoryName,
      searchQuery: ''
    }));
    setActiveView('shop');
  };

  const navigateToBrand = (brandName: string) => {
    setFilters((prev) => ({
      ...prev,
      category: 'All',
      brands: [brandName as any],
      searchQuery: ''
    }));
    setActiveView('shop');
  };

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setActiveView('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  // Order Placement
  const placeOrder = (orderPayload: {
    address: ShippingAddress;
    paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Cash on Delivery';
    deliveryOption: 'Standard' | 'Express';
  }): Order => {
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      id: `MNZ-2026-${orderNumber}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: [...cart],
      subtotal,
      discount: discountAmount,
      deliveryFee: orderPayload.deliveryOption === 'Express' ? 199 : deliveryFee,
      tax: taxAmount,
      total: totalPrice + (orderPayload.deliveryOption === 'Express' ? 199 : 0),
      shippingAddress: orderPayload.address,
      paymentMethod: orderPayload.paymentMethod,
      deliveryOption: orderPayload.deliveryOption,
      status: 'Confirmed',
      estimatedDelivery: orderPayload.deliveryOption === 'Express' ? 'Within 24 Hours' : '3-4 Business Days',
      trackingSteps: [
        {
          title: 'Order Confirmed',
          description: `Authorized via ${orderPayload.paymentMethod}`,
          timestamp: 'Just now',
          completed: true,
          current: true
        },
        {
          title: 'Atelier Quality Inspection',
          description: 'Garments steamed, tagged and packaged in luxury sleeve',
          timestamp: 'Scheduled',
          completed: false
        },
        {
          title: 'Priority Courier Transit',
          description: 'BlueDart Gold Luxury Concierge Handover',
          timestamp: 'Scheduled',
          completed: false
        },
        {
          title: 'Delivered to Doorstep',
          description: `To ${orderPayload.address.fullName}, ${orderPayload.address.city}`,
          timestamp: 'Scheduled',
          completed: false
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLatestOrder(newOrder);
    clearCart();
    setActiveView('order-success');
    return newOrder;
  };

  const addSavedAddress = (addr: ShippingAddress) => {
    setSavedAddresses((prev) => [addr, ...prev]);
  };

  return (
    <ShopContext.Provider
      value={{
        activeView,
        setActiveView,
        navigateToCategory,
        navigateToBrand,
        selectedProduct,
        openProductDetails,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        subtotal,
        discountAmount,
        deliveryFee,
        taxAmount,
        totalPrice,
        totalCartItemsCount,
        freeShippingThreshold,
        freeShippingProgress,
        wishlist,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        moveToCart,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        filteredProducts,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        searchModalOpen,
        setSearchModalOpen,
        orders,
        latestOrder,
        placeOrder,
        selectedOrderForTracking,
        setSelectedOrderForTracking,
        user,
        savedAddresses,
        addSavedAddress,
        isAuthModalOpen,
        setIsAuthModalOpen,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
