# MENZO — Haute Menswear & Luxury Fashion E-Commerce Platform

[![React](https://img.shields.io/badge/React-19.0.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Google Merchant Feed](https://img.shields.io/badge/Google_Merchant_Center-RSS_2.0_Valid-4285F4?logo=google&logoColor=white)](https://merchants.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An architectural-grade, full-stack luxury menswear e-commerce application crafted in **React 19**, **TypeScript**, **Tailwind CSS v4**, and an **Express.js** backend. 

Engineered with an **"Elegant Dark"** aesthetic (`#0a0a0a` canvas, `#c5a059` warm gold accents, and deep obsidian cards), **MENZO** provides an end-to-end shopping experience featuring catalog filtering, dynamic product details, slide-over cart drawer, instant multi-step checkout with live order tracking, customer reviews, VIP membership portal, and a **native Google Merchant Center & Google Ads live product feed engine**.

---

## ✨ Features & Capabilities

### 🛍️ 1. Storefront & Catalog Experience
- **Curated Haute Collections**: Categorized by *Shirts, T-Shirts, Selvedge Denim, Tailored Trousers, Jackets, Hoodies, Footwear, Horology, Sunglasses*, and *Leather Accessories*.
- **Faceted Multi-Filter Engine**: Filter by category, price ranges, sizes, colors, sort orders (Price Low/High, Rating, Newest, Discount), and stock availability.
- **Instant Search & Autocomplete**: Real-time modal search with keyboard navigation, price badges, and rapid suggestions.
- **Quick View Modal & Product Details**: Interactive image galleries with zoom, color swatches, dynamic size picker, stock counter, fabric & care specifications, and client styling recommendations.

### 💳 2. Cart, Checkout & Order Lifecycle
- **Slide-Over Interactive Cart Drawer**: Quantity adjustment, instant total recalculation, free shipping progress bar, and coupon code redemption.
- **Streamlined Checkout Flow**: Multi-step checkout with address auto-formatting, order summary breakdown, and simulated instant payment methods (UPI, Credit/Debit Card, Net Banking, Cash on Delivery).
- **Live Order Tracking**: Interactive step-by-step dispatch status tracking (*Confirmed ➔ Atelier Preparation ➔ Shipped ➔ Out for Delivery ➔ Delivered*) with tracking IDs and express delivery ETAs.
- **Local Persistence**: State automatically persists via client-side storage for carts, wishlist items, saved addresses, and recent order history.

### 🌐 3. Native Google Merchant Center & Google Ads Product Feed Engine
- **Live XML RSS 2.0 Feed (`/api/feed/google-merchant.xml`)**: 100% compliant with official Google Merchant Center specifications for automated *Scheduled Fetch*.
- **Multi-Format Export**: Also provides Tab-Delimited TSV (`/api/feed/google-merchant.tsv`), CSV (`/api/feed/google-merchant.csv`), and REST JSON (`/api/feed/google-merchant.json`).
- **Google Taxonomy Auto-Mapping**: Automatic assignment of Google product category IDs (e.g., `Apparel & Accessories > Clothing > Shirts & Tops`).
- **Smart Bidding & Performance Max (PMax) Custom Labels**:
  - `custom_label_0`: **Performance Tier** (`BestSeller`, `NewArrival`, `CoreCatalog`)
  - `custom_label_1`: **Margin Tier** (`HighTierLuxury`, `AccessibleLuxury`)
  - `custom_label_2`: **Category Group** (`Shirts`, `Jeans`, `Jackets`, `Shoes`, etc.)
  - `custom_label_3`: **Discount Tier** (`HighDiscount`, `MidDiscount`, `FullPrice`)
  - `custom_label_4`: **Stock Readiness** (`ReadyToDispatch`, `Backorder`)
- **In-App Feed Manager Hub**: Accessible from the top announcement bar, VIP account menu, and footer for 1-click URL copying, diagnostic audits, and file downloads.

### 👑 4. VIP Client Portal & Social Proof
- **VIP Account Dashboard**: Order history logs, saved address book, payment preferences, notification toggles, and VIP tier tracking.
- **Customer Ratings & Review Engine**: Verified buyer reviews with star ratings, fit feedback, and verified badges.
- **Wishlist Management**: One-click bookmarking with heart toggle animations.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite`
- **Backend / API Server**: [Express.js](https://expressjs.com/) with [TSX](https://github.com/privatenumber/tsx) and [esbuild](https://esbuild.github.io/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Motion](https://motion.dev/) & [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Bundler / Dev Server**: [Vite 6](https://vitejs.dev/)

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**, **yarn**, or **pnpm**

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/menzo-luxury-storefront.git
cd menzo-luxury-storefront
