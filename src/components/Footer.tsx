import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Award, 
  Instagram, 
  Twitter, 
  Youtube, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { setActiveView, updateFilter } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleNavCategory = (cat: string) => {
    updateFilter('category', cat);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#0c0c0c] text-zinc-400 border-t border-zinc-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 rounded-xl bg-[#0a0a0a] border border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/20 flex items-center justify-center text-[#c5a059] flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">100% Certified</h4>
              <p className="text-[11px] text-zinc-400">Authentic designer apparel</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/20 flex items-center justify-center text-[#c5a059] flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Express Dispatch</h4>
              <p className="text-[11px] text-zinc-400">Complimentary over ₹1,999</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/20 flex items-center justify-center text-[#c5a059] flex-shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">15-Day Returns</h4>
              <p className="text-[11px] text-zinc-400">Hassle-free doorstep pickup</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/20 flex items-center justify-center text-[#c5a059] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Secure Payment</h4>
              <p className="text-[11px] text-zinc-400">256-Bit encrypted checkout</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-black tracking-[0.25em] text-white">
                MENZO
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#c5a059] text-black font-extrabold tracking-widest uppercase">
                HAUTE
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed font-light">
              MENZO redefines contemporary menswear by marrying Italian artisanal craftsmanship with modern minimalist silhouettes. Designed for the discerning gentleman.
            </p>

            <div className="pt-2 flex items-center gap-2.5">
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-zinc-400 border border-zinc-800 flex items-center justify-center transition-colors">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-zinc-400 border border-zinc-800 flex items-center justify-center transition-colors">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-zinc-400 border border-zinc-800 flex items-center justify-center transition-colors">
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-[#c5a059] hover:text-black text-zinc-400 border border-zinc-800 flex items-center justify-center transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase font-bold tracking-widest text-white">
              Collections
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavCategory('Shirts')} className="hover:text-[#c5a059] transition-colors">
                  Formal & Oxford Shirts
                </button>
              </li>
              <li>
                <button onClick={() => handleNavCategory('T-Shirts')} className="hover:text-[#c5a059] transition-colors">
                  Supima Pima T-Shirts
                </button>
              </li>
              <li>
                <button onClick={() => handleNavCategory('Jeans')} className="hover:text-[#c5a059] transition-colors">
                  Selvedge Denim
                </button>
              </li>
              <li>
                <button onClick={() => handleNavCategory('Jackets')} className="hover:text-[#c5a059] transition-colors">
                  Leather & Suede Jackets
                </button>
              </li>
              <li>
                <button onClick={() => handleNavCategory('Shoes')} className="hover:text-[#c5a059] transition-colors">
                  Handcrafted Footwear
                </button>
              </li>
              <li>
                <button onClick={() => handleNavCategory('Accessories')} className="hover:text-[#c5a059] transition-colors">
                  Horology & Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase font-bold tracking-widest text-white">
              Concierge Care
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveView('account')} className="hover:text-[#c5a059] transition-colors">
                  Track Live Shipment
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('wishlist')} className="hover:text-[#c5a059] transition-colors">
                  Saved Wishlist
                </button>
              </li>
              <li>
                <a href="#size-guide" onClick={(e) => { e.preventDefault(); setActiveView('shop'); }} className="hover:text-[#c5a059] transition-colors">
                  Bespoke Size Guide
                </a>
              </li>
              <li>
                <a href="#concierge" onClick={(e) => { e.preventDefault(); alert('Concierge hotline: +91 1800-419-MENZO (Mon-Sat 9AM-8PM)'); }} className="hover:text-[#c5a059] transition-colors">
                  Contact Atelier Advisor
                </a>
              </li>
              <li>
                <span className="text-zinc-600">Care & Garment Longevity</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-3">
            <h4 className="text-[11px] uppercase font-bold tracking-widest text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" /> The Atelier Gazette
            </h4>
            <p className="text-xs text-zinc-400 font-light">
              Subscribe to receive exclusive invitations to private runway previews and a <strong>₹500 voucher</strong> on your first order.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Thank you! Privilege code <strong>MENZO500</strong> has been activated for you.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-3.5 py-2 rounded-l bg-black border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#c5a059]"
                  />
                  <button
                    type="submit"
                    id="newsletter-subscribe-btn"
                    className="px-4 py-2 rounded-r bg-[#c5a059] hover:brightness-110 text-black font-bold text-xs flex items-center justify-center cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-zinc-600 block">
                  Unsubscribe anytime. We respect your confidentiality.
                </span>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div>
            © {new Date().getFullYear()} MENZO Luxury Retail Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-[11px]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Atelier Service</a>
            <a href="#" className="hover:text-white transition-colors">Security & Compliance</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
