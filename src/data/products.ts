import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Premium Black Oversized Heavyweight T-Shirt',
    brand: 'Hugo Boss',
    category: 'T-Shirts',
    originalPrice: 3499,
    price: 1999,
    discountPercent: 43,
    rating: 4.8,
    reviewCount: 328,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Onyx Black', hex: '#111111', imageIndex: 0 },
      { name: 'Washed Charcoal', hex: '#2b2b2b', imageIndex: 1 },
      { name: 'Vintage Off-White', hex: '#e8e6df', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Crafted from 280 GSM combed organic cotton with a drop-shoulder cut. Features reinforced ribbing at the neck and a subtle tonal matte silicone logo on the chest. Designed for an effortless street-luxe silhouette.',
    details: {
      material: '100% Organic Combed Heavyweight Cotton (280 GSM)',
      fit: 'Oversized Boxy Silhouette / Dropped Shoulders',
      care: 'Machine wash cold inside out, do not tumble dry',
      origin: 'Made in Portugal',
      sku: 'MNZ-TS-01-BLK'
    },
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 14,
    tags: ['Oversized', 'Heavyweight', 'Street Luxe', 'Organic Cotton']
  },
  {
    id: 'prod-2',
    name: 'Classic White Royal Oxford Tailored Shirt',
    brand: 'Ralph Lauren',
    category: 'Shirts',
    originalPrice: 6999,
    price: 4499,
    discountPercent: 36,
    rating: 4.9,
    reviewCount: 412,
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620012253295-c15c429fbb3e?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Pure White', hex: '#ffffff', imageIndex: 0 },
      { name: 'Sky Blue', hex: '#96b6d8', imageIndex: 1 },
      { name: 'French Pink', hex: '#e8c5c8', imageIndex: 2 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'A timeless staple woven from 120-two-ply Egyptian cotton. Features a spread collar with removable brass stays, mother-of-pearl buttons, and single-needle tailoring throughout.',
    details: {
      material: '100% Giza Egyptian Long-Staple Cotton',
      fit: 'Tailored Slim Fit',
      care: 'Warm machine wash, steam iron while damp',
      origin: 'Crafted in Italy',
      sku: 'MNZ-SH-02-WHT'
    },
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 22,
    tags: ['Formal', 'Business Luxury', 'Egyptian Cotton', 'Wrinkle Resistant']
  },
  {
    id: 'prod-3',
    name: 'Luxury Slim-Fit Black Satin-Finish Shirt',
    brand: 'Calvin Klein',
    category: 'Shirts',
    originalPrice: 5499,
    price: 3299,
    discountPercent: 40,
    rating: 4.7,
    reviewCount: 189,
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Midnight Black', hex: '#0a0a0a', imageIndex: 0 },
      { name: 'Deep Navy', hex: '#0c1a2e', imageIndex: 1 },
      { name: 'Burgundy Wine', hex: '#3e131e', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Elevate your evening wardrobe with this lustrous satin-weave stretch cotton shirt. Features hidden placket buttons, contoured back darts, and crisp Italian cuffs for a sharp silhouette.',
    details: {
      material: '97% Micro-Sateen Cotton, 3% Elastane',
      fit: 'Sculpted Slim Fit',
      care: 'Dry clean recommended or gentle hand wash',
      origin: 'Made in Turkey',
      sku: 'MNZ-SH-03-BLK'
    },
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    stockCount: 9,
    tags: ['Evening', 'Cocktail', 'Satin Finish', 'Party']
  },
  {
    id: 'prod-4',
    name: 'Premium Selvedge Blue Denim Jeans',
    brand: "Levi's",
    category: 'Jeans',
    originalPrice: 7999,
    price: 4999,
    discountPercent: 38,
    rating: 4.9,
    reviewCount: 520,
    images: [
      'https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Raw Indigo', hex: '#1c2841', imageIndex: 0 },
      { name: 'Vintage Stone Wash', hex: '#4a628a', imageIndex: 1 },
      { name: 'Charcoal Fade', hex: '#33373d', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Woven on vintage shuttle looms in Okayama using 14.5oz Japanese red-line selvedge denim. Finished with copper rivets, leather back patch, and button fly that ages beautifully with each wear.',
    details: {
      material: '100% Japanese Selvedge Cotton (14.5 oz)',
      fit: 'Straight Tapered / Mid Rise',
      care: 'Wash inside-out in cold water every 3-6 months',
      origin: 'Milled in Okayama, Japan',
      sku: 'MNZ-JN-04-IND'
    },
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 18,
    tags: ['Selvedge', 'Japanese Denim', 'Heritage', 'Fade Master']
  },
  {
    id: 'prod-5',
    name: 'Relaxed Tailored Beige Pleated Trousers',
    brand: 'Hugo Boss',
    category: 'Trousers',
    originalPrice: 6499,
    price: 3799,
    discountPercent: 42,
    rating: 4.8,
    reviewCount: 215,
    images: [
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Sand Beige', hex: '#d4c4a8', imageIndex: 0 },
      { name: 'Olive Sage', hex: '#586249', imageIndex: 1 },
      { name: 'Charcoal Grey', hex: '#3b3d42', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Designed with double reverse front pleats, adjustable side buckles, and a gentle crop at the ankle. Crafted in a lightweight wool-viscose blend that drapes with unmatched sophistication.',
    details: {
      material: '60% Fine Wool, 38% Viscose, 2% Lycra',
      fit: 'Relaxed Tapered with Double Pleats',
      care: 'Professional dry clean only',
      origin: 'Made in Italy',
      sku: 'MNZ-TR-05-BGE'
    },
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    stockCount: 12,
    tags: ['Pleated', 'Old Money', 'Quiet Luxury', 'Summer Wool']
  },
  {
    id: 'prod-6',
    name: 'Artisan Lambskin Black Biker Leather Jacket',
    brand: 'MENZO Atelier',
    category: 'Jackets',
    originalPrice: 18999,
    price: 11999,
    discountPercent: 37,
    rating: 4.9,
    reviewCount: 370,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Matte Jet Black', hex: '#141414', imageIndex: 0 },
      { name: 'Vintage Espresso', hex: '#2b1d14', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Supple full-grain Italian lambskin leather with antiqued gunmetal YKK Excella hardware. Features quilted diamond interior lining, asymmetric moto zip, and zippered gusset cuffs.',
    details: {
      material: '100% Full-Grain Italian Nappa Lambskin, Cupro Lining',
      fit: 'Structured Slim Fit Biker Cut',
      care: 'Specialist leather clean only',
      origin: 'Handcrafted in Florence, Italy',
      sku: 'MNZ-JK-06-LEA'
    },
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 7,
    tags: ['Genuine Leather', 'Signature Piece', 'Handmade', 'Lifetime Guarantee']
  },
  {
    id: 'prod-7',
    name: 'Premium French Terry Minimalist Grey Hoodie',
    brand: 'Nike',
    category: 'Hoodies',
    originalPrice: 4999,
    price: 2999,
    discountPercent: 40,
    rating: 4.8,
    reviewCount: 290,
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Heather Grey', hex: '#8a8d91', imageIndex: 0 },
      { name: 'Core Black', hex: '#161618', imageIndex: 1 },
      { name: 'Moss Forest', hex: '#263428', imageIndex: 2 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description: 'Heavyweight 450 GSM diagonal loopback French terry. Designed without drawstrings for a clean architectural aesthetic, featuring double-walled hood and concealed side seam pockets.',
    details: {
      material: '100% Compact Spun Cotton French Terry (450 GSM)',
      fit: 'Relaxed Athleisure Fit',
      care: 'Wash cold, line dry in shade',
      origin: 'Made in South Korea',
      sku: 'MNZ-HD-07-GRY'
    },
    isNewArrival: false,
    isFeatured: true,
    inStock: true,
    stockCount: 25,
    tags: ['Loopback Terry', 'Minimalist', 'Cozy Luxe', 'Heavyweight']
  },
  {
    id: 'prod-8',
    name: 'Mercerized Pima Cotton Designer Polo Shirt',
    brand: 'Tommy Hilfiger',
    category: 'T-Shirts',
    originalPrice: 4299,
    price: 2499,
    discountPercent: 42,
    rating: 4.7,
    reviewCount: 164,
    images: [
      'https://images.unsplash.com/photo-1625910513413-74291c944882?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Royal Navy', hex: '#0f2038', imageIndex: 0 },
      { name: 'Snow White', hex: '#fcfcfc', imageIndex: 1 },
      { name: 'Cognac Brown', hex: '#63381c', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Double-mercerized Peruvian Pima cotton with a silk-like touch and radiant color fastness. Structured knit collar with tipping and engraved genuine horn buttons.',
    details: {
      material: '100% Peruvian Long-Staple Pima Cotton',
      fit: 'Athletic Slim Fit',
      care: 'Gentle cycle inside out, iron on low',
      origin: 'Made in Peru',
      sku: 'MNZ-PL-08-NVY'
    },
    isNewArrival: true,
    isFeatured: false,
    inStock: true,
    stockCount: 19,
    tags: ['Pima Cotton', 'Mercerized', 'Smart Casual', 'Resort Wear']
  },
  {
    id: 'prod-9',
    name: 'Minimalist Artisan White Calfskin Sneakers',
    brand: 'Adidas',
    category: 'Shoes',
    originalPrice: 8999,
    price: 5499,
    discountPercent: 39,
    rating: 4.9,
    reviewCount: 440,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Chalk White & Gold', hex: '#f7f6f2', imageIndex: 0 },
      { name: 'Triple Black', hex: '#111111', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Full-grain buttery Italian calfskin upper stitched directly to a vulcanized Margom rubber sole. Memory foam leather-lined insole for supreme all-day luxury comfort.',
    details: {
      material: '100% Full-Grain Italian Calfskin, Margom Rubber Sole',
      fit: 'True to Size (EU Sizing translated)',
      care: 'Wipe with damp cloth and apply leather conditioner',
      origin: 'Handcrafted in Civitanova Marche, Italy',
      sku: 'MNZ-SH-09-WHT'
    },
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: true,
    inStock: true,
    stockCount: 16,
    tags: ['Calfskin Leather', 'Margom Sole', 'Clean Aesthetic', 'Handmade']
  },
  {
    id: 'prod-10',
    name: 'Aviation Chronograph Obsidian Black Watch',
    brand: 'Armani Exchange',
    category: 'Watches',
    originalPrice: 14999,
    price: 8999,
    discountPercent: 40,
    rating: 4.9,
    reviewCount: 198,
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Obsidian DLC Black', hex: '#0e0e10', imageIndex: 0 },
      { name: 'Brushed Titanium Silver', hex: '#9ea2a8', imageIndex: 1 },
      { name: 'Rose Gold & Black', hex: '#b37d69', imageIndex: 2 }
    ],
    sizes: ['M', 'L'],
    description: '42mm DLC diamond-like carbon coated 316L stainless steel case. Features scratch-proof anti-reflective sapphire crystal, Swiss quartz movement, and genuine horween leather strap with deployment clasp. Water resistant to 100 meters.',
    details: {
      material: '316L Stainless Steel DLC, Sapphire Crystal, Horween Leather',
      fit: '42mm Diameter / 20mm Lug Width',
      care: 'Wipe case with microfiber cloth, service battery every 3 yrs',
      origin: 'Swiss Movement, Assembled in Geneve',
      sku: 'MNZ-WA-10-BLK'
    },
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    stockCount: 8,
    tags: ['Sapphire Glass', 'Swiss Movement', 'Waterproof 100m', 'Limited Batch']
  },
  {
    id: 'prod-11',
    name: 'Handcrafted Acetate Polarized Luxury Sunglasses',
    brand: 'MENZO Atelier',
    category: 'Sunglasses',
    originalPrice: 5999,
    price: 3499,
    discountPercent: 42,
    rating: 4.8,
    reviewCount: 145,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Tortoiseshell Havana', hex: '#482a17', imageIndex: 0 },
      { name: 'Gloss Piano Black', hex: '#111111', imageIndex: 1 },
      { name: 'Smoky Champagne', hex: '#a89d85', imageIndex: 2 }
    ],
    sizes: ['M'],
    description: 'Custom cured Italian Mazzucchelli acetate frame with 7-barrel hinges and 24k gold leaf internal wirecore. Fitted with Category 3 CR-39 polarized lenses offering 100% UVA/UVB protection.',
    details: {
      material: 'Mazzucchelli Bio-Acetate, CR-39 Polarized Lenses',
      fit: '51-20-145 (Universal Classic Fit)',
      care: 'Clean with provided silk microfiber cloth and spray',
      origin: 'Handmade in Belluno, Italy',
      sku: 'MNZ-SG-11-TOR'
    },
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    stockCount: 15,
    tags: ['Polarized', 'Mazzucchelli Acetate', 'UV400', 'Handcrafted']
  },
  {
    id: 'prod-12',
    name: 'Full-Grain Reversible Bridle Leather Belt',
    brand: 'Ralph Lauren',
    category: 'Accessories',
    originalPrice: 3999,
    price: 1999,
    discountPercent: 50,
    rating: 4.9,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Black & Saddle Brown Reversible', hex: '#241a15', imageIndex: 0 },
      { name: 'Dark Havana Tan', hex: '#523420', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Hand-burnished English bridle leather featuring a rotating solid brushed brass buckle. Flips seamlessly between pitch black and warm saddle brown for versatile formal and smart-casual styling.',
    details: {
      material: '100% Vegetable-Tanned English Bridle Leather',
      fit: '34mm Width / Reversible Mechanism',
      care: 'Condition leather with neutral wax every 6 months',
      origin: 'Crafted in Walsall, England',
      sku: 'MNZ-BL-12-REV'
    },
    isNewArrival: false,
    isFeatured: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 30,
    tags: ['Reversible', 'Full Grain', 'Solid Brass', 'Gift Ready']
  },
  {
    id: 'prod-13',
    name: 'Hand-Tailored Double-Breasted Wool Overcoat',
    brand: 'Hugo Boss',
    category: 'Jackets',
    originalPrice: 24999,
    price: 15999,
    discountPercent: 36,
    rating: 5.0,
    reviewCount: 112,
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Camel Tan', hex: '#a88053', imageIndex: 0 },
      { name: 'Charcoal Herringbone', hex: '#31343a', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Luxurious double-faced virgin wool and cashmere blend. Peak lapels, horn buttons, deep flap pockets, and back walking vent for supreme winter elegance.',
    details: {
      material: '85% Virgin Wool, 15% Mongolian Cashmere',
      fit: 'Tailored Sartorial Fit',
      care: 'Dry clean only, store on wide wooden hanger',
      origin: 'Made in Germany',
      sku: 'MNZ-CT-13-CAM'
    },
    isNewArrival: true,
    isFeatured: true,
    inStock: true,
    stockCount: 5,
    tags: ['Cashmere Blend', 'Overcoat', 'Winter Luxury', 'Peak Lapels']
  },
  {
    id: 'prod-14',
    name: 'Suede Chelsea Boots with Goodyear Welt',
    brand: 'Puma',
    category: 'Shoes',
    originalPrice: 9499,
    price: 5999,
    discountPercent: 37,
    rating: 4.8,
    reviewCount: 178,
    images: [
      'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Tobacco Brown Suede', hex: '#61432f', imageIndex: 0 },
      { name: 'Midnight Jet Suede', hex: '#1c1c1e', imageIndex: 1 }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Hydrophobic Charles F. Stead English calf suede featuring Goodyear welted construction, durable studded rubber Danite outsole, and elasticated side gussets.',
    details: {
      material: 'Stead English Suede, Calf Leather Lining, Dainite Sole',
      fit: 'True to Size / Ankle Height',
      care: 'Use suede brush and waterproofing protector spray',
      origin: 'Handmade in Northamptonshire, England',
      sku: 'MNZ-BT-14-SUD'
    },
    isNewArrival: false,
    isFeatured: true,
    inStock: true,
    stockCount: 11,
    tags: ['Goodyear Welt', 'English Suede', 'Chelsea Boots', 'Water Resistant']
  },
  {
    id: 'prod-15',
    name: 'Executive Silk Necktie & Pocket Square Set',
    brand: 'Armani Exchange',
    category: 'Accessories',
    originalPrice: 2999,
    price: 1499,
    discountPercent: 50,
    rating: 4.9,
    reviewCount: 95,
    images: [
      'https://images.unsplash.com/photo-1589756823695-278bc923f962?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Burgundy Paisley & Gold', hex: '#4a1525', imageIndex: 0 },
      { name: 'Midnight Navy Microdot', hex: '#0e1d38', imageIndex: 1 }
    ],
    sizes: ['M'],
    description: 'Pure Jacquard-woven Como silk tie with 8cm classic width, hand-rolled edges, and pure wool interlining that springs back without creasing.',
    details: {
      material: '100% Jacquard Como Silk, Pure Wool Interlining',
      fit: '8cm Blade Width x 148cm Length',
      care: 'Dry clean only, steam lightly if needed',
      origin: 'Made in Como, Italy',
      sku: 'MNZ-AC-15-TIE'
    },
    isNewArrival: true,
    isFeatured: false,
    inStock: true,
    stockCount: 40,
    tags: ['Italian Silk', 'Hand Rolled', 'Luxury Gift', 'Formal']
  },
  {
    id: 'prod-16',
    name: 'Slim Tapered Stretch Chino Trousers',
    brand: 'Levi\'s',
    category: 'Trousers',
    originalPrice: 4499,
    price: 2499,
    discountPercent: 44,
    rating: 4.7,
    reviewCount: 260,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1200&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Navy Blue', hex: '#162238', imageIndex: 0 },
      { name: 'Khaki Tan', hex: '#b5a17b', imageIndex: 1 },
      { name: 'Gunmetal Grey', hex: '#444850', imageIndex: 2 }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Crafted from soft twill with 4-way mechanical stretch. Features hidden zipper security pocket, taped inner seams, and custom horn-look buttons.',
    details: {
      material: '98% Cotton Twill, 2% Spandex',
      fit: 'Slim Tapered Cut',
      care: 'Machine wash warm, tumble dry medium',
      origin: 'Made in Vietnam',
      sku: 'MNZ-TR-16-NVY'
    },
    isNewArrival: false,
    isFeatured: true,
    inStock: true,
    stockCount: 28,
    tags: ['Chinos', 'Smart Casual', '4-Way Stretch', 'Wrinkle Free']
  }
];
