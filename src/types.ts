export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Product {
  id: string;
  name: string;
  brand: 'Ralph Lauren' | 'Hugo Boss' | 'Calvin Klein' | "Levi's" | 'Nike' | 'Tommy Hilfiger' | 'Adidas' | 'Puma' | 'Armani Exchange' | 'MENZO Atelier';
  category: 'T-Shirts' | 'Shirts' | 'Jeans' | 'Trousers' | 'Jackets' | 'Hoodies' | 'Shoes' | 'Watches' | 'Sunglasses' | 'Accessories';
  originalPrice: number;
  price: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  description: string;
  details: {
    material: string;
    fit: string;
    care: string;
    origin: string;
    sku: string;
  };
  isNewArrival?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  inStock: boolean;
  stockCount?: number;
  tags: string[];
}

export interface CartItem {
  id: string; // unique item instance id (productId-size-color)
  product: Product;
  selectedSize: ProductSize;
  selectedColor: ProductColor;
  quantity: number;
  addedAt: number;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: number;
}

export interface FilterState {
  category: string;
  brands: string[];
  sizes: ProductSize[];
  colors: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'best-selling';
  searchQuery: string;
  onlyDiscounted: boolean;
  onlyInStock: boolean;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
  addressType: 'Home' | 'Work' | 'Other';
}

export type OrderStatus = 'Confirmed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';

export interface OrderTrackingStep {
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Cash on Delivery';
  deliveryOption: 'Standard' | 'Express';
  status: OrderStatus;
  estimatedDelivery: string;
  trackingSteps: OrderTrackingStep[];
}

export interface CategoryInfo {
  id: string;
  name: string;
  slug: string;
  image: string;
  itemCount: number;
  tagline: string;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  productName: string;
  fitFeedback: 'Runs Small' | 'True to Size' | 'Runs Large';
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'cart' | 'wishlist' | 'info' | 'success' | 'coupon';
  productImage?: string;
}
