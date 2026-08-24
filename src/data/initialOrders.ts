import { Order } from '../types';
import { PRODUCTS } from './products';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'MNZ-2026-8841',
    date: 'Aug 20, 2026',
    items: [
      {
        id: 'prod-6-L-Matte Jet Black',
        product: PRODUCTS[5], // Leather Jacket
        selectedSize: 'L',
        selectedColor: PRODUCTS[5].colors[0],
        quantity: 1,
        addedAt: Date.now() - 340000000
      },
      {
        id: 'prod-1-M-Onyx Black',
        product: PRODUCTS[0], // T-Shirt
        selectedSize: 'M',
        selectedColor: PRODUCTS[0].colors[0],
        quantity: 2,
        addedAt: Date.now() - 340000000
      }
    ],
    subtotal: 15997,
    discount: 500,
    deliveryFee: 0,
    tax: 1859,
    total: 17356,
    shippingAddress: {
      fullName: 'Devendra Sharma',
      phone: '+91 98765 43210',
      email: 'dev90946064@gmail.com',
      addressLine: 'Apt 1402, The Camellias, Golf Course Road',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122002',
      addressType: 'Home'
    },
    paymentMethod: 'UPI',
    deliveryOption: 'Express',
    status: 'Out for Delivery',
    estimatedDelivery: 'Today by 6:00 PM',
    trackingSteps: [
      {
        title: 'Order Confirmed & Atelier Dispatched',
        description: 'Quality verification passed at Central Atelier',
        timestamp: 'Aug 20, 2026 • 10:14 AM',
        completed: true
      },
      {
        title: 'Air Transit Hub',
        description: 'Arrived at Gurugram Express Sort Center',
        timestamp: 'Aug 22, 2026 • 04:30 AM',
        completed: true
      },
      {
        title: 'Out for Delivery',
        description: 'Courier assigned (BlueDart Gold Luxury Concierge)',
        timestamp: 'Aug 24, 2026 • 08:45 AM',
        completed: true,
        current: true
      },
      {
        title: 'Delivered',
        description: 'Signature upon delivery required',
        timestamp: 'Estimated: Today, 6:00 PM',
        completed: false
      }
    ]
  },
  {
    id: 'MNZ-2026-7219',
    date: 'Jul 15, 2026',
    items: [
      {
        id: 'prod-9-M-Chalk White',
        product: PRODUCTS[8], // Sneakers
        selectedSize: 'M',
        selectedColor: PRODUCTS[8].colors[0],
        quantity: 1,
        addedAt: Date.now() - 3400000000
      }
    ],
    subtotal: 5499,
    discount: 550,
    deliveryFee: 0,
    tax: 593,
    total: 5542,
    shippingAddress: {
      fullName: 'Devendra Sharma',
      phone: '+91 98765 43210',
      email: 'dev90946064@gmail.com',
      addressLine: 'Apt 1402, The Camellias, Golf Course Road',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122002',
      addressType: 'Home'
    },
    paymentMethod: 'Credit/Debit Card',
    deliveryOption: 'Standard',
    status: 'Delivered',
    estimatedDelivery: 'Jul 18, 2026',
    trackingSteps: [
      {
        title: 'Order Confirmed',
        description: 'Payment authorized via HDFC Infinia',
        timestamp: 'Jul 15, 2026 • 02:22 PM',
        completed: true
      },
      {
        title: 'Handed to Carrier',
        description: 'Dispatched from Mumbai fulfillment studio',
        timestamp: 'Jul 16, 2026 • 11:00 AM',
        completed: true
      },
      {
        title: 'Delivered to Recipient',
        description: 'Signed by Devendra Sharma',
        timestamp: 'Jul 18, 2026 • 01:15 PM',
        completed: true
      }
    ]
  }
];
