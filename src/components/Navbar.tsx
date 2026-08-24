import React, { useState, useEffect } from 'react';
import { 
  Search, 
  User, 
  Heart, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles,
  Flame,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';

export const Navbar: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    navigateToCategory, 
    totalCartItemsCount, 
    wishlist, 
    setIsCartDrawerOpen, 
    setSearchModalOpen, 
    setIsAuthModalOpen,
    user
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  interface NavLinkItem {
    label: string;
    view?: 'home' | 'shop';
    category?: string;
    filterType?: string;
    hasDropdown?: boolean;
    isHighlight?: boolean;
  }

  const navLinks: NavLinkItem[] = [
    { label: 'Home', view: 'home' },
    { label: 'New Arrivals', category: 'All', filterType: 'new' },
    { label: 'Clothing', category: 'All', hasDropdown: true },
    { label: 'T-Shirts', category: 'T-Shirts' },
    { label: 'Shirts', category: 'Shirts' },
    { label: 'Jeans', category: 'Jeans' },
    { label: 'Trousers', category: 'Trousers' },
    { label: 'Jackets', category: 'Jackets' },
    { label: 'Shoes', category: 'Shoes' },
    { label: 'Accessories', category: 'Accessories' },
    { label: 'Sale', category: 'All', filterType: 'sale', isHighlight: true },
  ];

  const handleNavClick = (link: NavLinkItem) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    if (link.view === 'home') {
      setActiveView('home');
      return;
    }
    if (link.category) {
      navigateToCategory(link.category);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <aside 
        aria-label="Promotional announcement"
        id="top-announcement-bar" 
        className="bg-[#0a0a0a] border-b border-zinc-800/90 text-xs text-zinc-400 py-2 px-4 sticky top-0 z-50 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex items-center gap-4 text-zinc-400 text-[11px] tracking-wider uppercase">
            <span className="flex items-center gap-1.5 text-[#c5a059] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Certified Authentic Designer Brands
            </span>
            <span className="text-zinc-700">•</span>
            <span>Atelier Concierge Service</span>
          </div>

          <div className="flex items-center justify-center gap-2 mx-auto md:mx-0 font-medium text-xs text-zinc-300">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] uppercase font-bold tracking-[0.15em] bg-[#c5a059]/15 text-[#c5a059] border border-[#c5a059]/30">
              Privilege Drop
            </span>
            <span>Complimentary Express Shipping on Orders Above ₹1,999</span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-zinc-400 text-xs tracking-wider uppercase">
            <button 
              id="top-vip-track-btn"
              onClick={() => setActiveView('account')} 
              className="hover:text-[#c5a059] transition-colors cursor-pointer text-[11px]"
            >
              VIP Concierge
            </button>
            <span className="text-zinc-700">•</span>
            <span className="text-zinc-500 text-[11px]">INR (₹)</span>
          </div>
        </div>
      </aside>

      {/* Main Luxury Sticky Navbar */}
      <header 
        id="main-header"
        className={`sticky top-[33px] z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-800 shadow-2xl py-3' 
            : 'bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-zinc-800/80 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Hamburger & Brand Logo Left */}
            <div className="flex items-center gap-4">
              <button 
                id="mobile-hamburger-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              {/* MENZO Logo */}
              <button 
                id="brand-logo-btn"
                onClick={() => setActiveView('home')}
                className="flex items-center gap-2 text-left group focus:outline-none"
              >
                <div className="text-2xl sm:text-3xl font-black tracking-tighter text-[#c5a059] select-none">
                  MENZO
                </div>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[11px] uppercase tracking-[0.2em] font-medium">
              {navLinks.map((link) => {
                const isSale = link.isHighlight;
                const isCurrent = activeView === 'home' && link.view === 'home';

                return (
                  <div 
                    key={link.label} 
                    className="relative group"
                    onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                    onMouseLeave={() => link.hasDropdown && setActiveDropdown(null)}
                  >
                    <button
                      id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => handleNavClick(link)}
                      className={`py-1 transition-colors flex items-center gap-1 cursor-pointer ${
                        isSale 
                          ? 'text-[#ff4e4e] hover:brightness-125 font-bold' 
                          : isCurrent 
                            ? 'text-[#c5a059]' 
                            : 'text-zinc-300/80 hover:text-[#c5a059]'
                      }`}
                    >
                      {link.label}
                      {link.hasDropdown && (
                        <ChevronDown className="w-3 h-3 text-zinc-500 group-hover:rotate-180 transition-transform duration-200" />
                      )}
                    </button>

                    {/* Mega Dropdown for Clothing */}
                    {link.hasDropdown && activeDropdown === link.label && (
                      <div className="absolute top-full left-0 w-80 mt-2 p-5 bg-[#0c0c0c] border border-zinc-800 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#c5a059] mb-3 pb-2 border-b border-zinc-800">
                          Sartorial Departments
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {CATEGORIES.slice(0, 6).map((cat) => (
                            <button
                              key={cat.id}
                              id={`mega-cat-${cat.slug.toLowerCase()}`}
                              onClick={() => {
                                navigateToCategory(cat.slug);
                                setActiveDropdown(null);
                              }}
                              className="text-left px-2 py-1.5 rounded text-xs text-zinc-300 hover:text-[#c5a059] hover:bg-zinc-900 transition-all flex flex-col"
                            >
                              <span className="font-medium">{cat.name}</span>
                              <span className="text-[10px] text-zinc-500">{cat.itemCount}+ Styles</span>
                            </button>
                          ))}
                        </div>
                        <div className="mt-3 pt-2 border-t border-zinc-800 flex items-center justify-between text-xs">
                          <button
                            id="mega-view-all-btn"
                            onClick={() => {
                              navigateToCategory('All');
                              setActiveDropdown(null);
                            }}
                            className="text-[#c5a059] hover:underline flex items-center gap-1 font-semibold text-xs tracking-wider"
                          >
                            Explore All Collections <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Side Action Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Search Button */}
              <button 
                id="header-search-btn"
                onClick={() => setSearchModalOpen(true)}
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all duration-200 cursor-pointer"
                aria-label="Open search"
                title="Search luxury apparel..."
              >
                <Search className="w-5 h-5" />
              </button>

              {/* User Account / VIP Button */}
              <button 
                id="header-account-btn"
                onClick={() => setActiveView('account')}
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all duration-200 relative cursor-pointer"
                aria-label="Open user account"
                title="VIP Member Account"
              >
                <User className="w-5 h-5" />
                {user && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#c5a059] rounded-full ring-2 ring-[#0a0a0a]"></span>
                )}
              </button>

              {/* Wishlist Button */}
              <button 
                id="header-wishlist-btn"
                onClick={() => setActiveView('wishlist')}
                className="p-2 text-zinc-400 hover:text-rose-400 hover:bg-zinc-800 rounded-full transition-all duration-200 relative cursor-pointer"
                aria-label={`Wishlist with ${wishlist.length} saved items`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-[#ff4e4e] fill-[#ff4e4e]' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#ff4e4e] rounded-full"></span>
                )}
              </button>

              {/* Shopping Bag Button */}
              <button 
                id="header-cart-btn"
                onClick={() => setIsCartDrawerOpen(true)}
                className="p-2 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-full transition-colors relative cursor-pointer"
                aria-label={`Shopping bag with ${totalCartItemsCount} items`}
              >
                <ShoppingBag className="w-5 h-5" />
                {totalCartItemsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#c5a059] rounded-full"></span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[88px] bottom-0 bg-[#0a0a0a]/98 backdrop-blur-xl border-t border-zinc-800 z-50 p-6 overflow-y-auto animate-in slide-in-from-left duration-200">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059]">
                  MENZO Collections
                </span>
                <span className="text-xs text-zinc-500">2026 Edition</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handleNavClick(link)}
                    className="text-left px-3 py-2.5 rounded-lg bg-zinc-900 hover:bg-[#c5a059]/10 hover:text-[#c5a059] text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-3">
                <button
                  id="mobile-search-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSearchModalOpen(true);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-200"
                >
                  <Search className="w-4 h-4 text-[#c5a059]" /> Search Products
                </button>
                <button
                  id="mobile-account-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveView('account');
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-200"
                >
                  <User className="w-4 h-4 text-[#c5a059]" /> VIP Profile & Orders
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
