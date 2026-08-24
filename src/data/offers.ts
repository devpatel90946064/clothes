export interface OfferPromo {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  code: string;
  minAmount?: number;
  discountType: 'percentage' | 'flat';
  discountValue: number;
}

export const OFFERS: OfferPromo[] = [
  {
    id: 'off-1',
    badge: 'EXCLUSIVE DROP',
    title: 'UP TO 50% OFF',
    subtitle: 'Seasonal luxury styles on curated designer apparel & footwear.',
    code: 'SEASON50',
    discountType: 'percentage',
    discountValue: 50
  },
  {
    id: 'off-2',
    badge: 'BUNDLE LUXE',
    title: 'BUY 2 GET 10% OFF',
    subtitle: 'Upgrade your essential wardrobe with additional bundle savings.',
    code: 'BUNDLE10',
    discountType: 'percentage',
    discountValue: 10
  },
  {
    id: 'off-3',
    badge: 'CONCIERGE EXPRESS',
    title: 'FREE SHIPPING ABOVE ₹1,999',
    subtitle: 'Complimentary premium priority packaging delivered to your door.',
    code: 'FREESHIP',
    minAmount: 1999,
    discountType: 'flat',
    discountValue: 150
  },
  {
    id: 'off-4',
    badge: 'WELCOME PRIVILEGE',
    title: 'NEW USER — GET ₹500 OFF',
    subtitle: 'Enjoy instant welcome privileges on your inaugural MENZO order.',
    code: 'MENZO500',
    minAmount: 2499,
    discountType: 'flat',
    discountValue: 500
  }
];
