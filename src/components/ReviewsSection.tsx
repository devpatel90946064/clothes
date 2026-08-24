import React from 'react';
import { Star, CheckCircle2, Quote, Sparkles } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/reviews';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews-section" className="py-16 sm:py-24 bg-[#0a0a0a] border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#c5a059]">
            Client Testimonials & Accolades
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight">
            The Word of Discerning Gentlemen
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-light">
            Over 25,000 discerning patrons trust MENZO for bespoke elegance, superior fabrics, and impeccable craftsmanship.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CUSTOMER_REVIEWS.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 rounded-xl bg-[#0c0c0c] border border-zinc-800 shadow-xl flex flex-col justify-between relative group hover:border-[#c5a059] transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-[#c5a059]/20 absolute top-6 right-6" />

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? 'text-[#c5a059] fill-[#c5a059]' : 'text-zinc-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* User Bio */}
              <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center gap-3.5">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border border-zinc-700"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs sm:text-sm font-medium text-white">{rev.author}</h4>
                    {rev.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" title="Verified Patron" />
                    )}
                  </div>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Verified Buyer • {rev.productName || 'Menzo Atelier'}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Aggregate Ratings Metric */}
        <div className="mt-16 p-6 rounded-xl bg-[#0c0c0c] border border-zinc-800 flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-display font-light text-white">4.9 / 5.0</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mt-1">Average Satisfaction</div>
          </div>
          <div className="h-8 w-px bg-zinc-800 hidden sm:block" />
          <div>
            <div className="text-2xl sm:text-3xl font-display font-light text-[#c5a059]">98.4%</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mt-1">Patron Retention</div>
          </div>
          <div className="h-8 w-px bg-zinc-800 hidden sm:block" />
          <div>
            <div className="text-2xl sm:text-3xl font-display font-light text-white">25,000+</div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mt-1">Garments Delivered</div>
          </div>
        </div>

      </div>
    </section>
  );
};
