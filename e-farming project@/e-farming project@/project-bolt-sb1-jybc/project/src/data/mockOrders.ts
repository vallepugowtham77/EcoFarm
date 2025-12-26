import { Order } from '../types';
import { shopProducts } from './shopProducts';

export const mockOrders: Order[] = [
  {
    id: 'order-001',
    userId: 'buyer1',
    items: [
      {
        productId: 'fert-001',
        product: shopProducts[0],
        quantity: 2,
        selectedLocation: 'Delhi, India'
      },
      {
        productId: 'seed-001',
        product: shopProducts[2],
        quantity: 1,
        selectedLocation: 'Delhi, India'
      }
    ],
    totalAmount: 850 * 2 + 1200,
    status: 'delivered',
    deliveryAddress: '123 Main Street, Delhi, India - 110001',
    orderDate: '2024-01-10',
    estimatedDelivery: '2024-01-13',
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'order-002',
    userId: 'buyer1',
    items: [
      {
        productId: 'pest-001',
        product: shopProducts[4],
        quantity: 3,
        selectedLocation: 'Hyderabad, India'
      }
    ],
    totalAmount: 680 * 3,
    status: 'shipped',
    deliveryAddress: '456 Oak Avenue, Hyderabad, India - 500001',
    orderDate: '2024-01-12',
    estimatedDelivery: '2024-01-15',
    trackingNumber: 'TRK987654321'
  },
  {
    id: 'order-003',
    userId: 'buyer1',
    items: [
      {
        productId: '1',
        product: {
          id: '1',
          name: 'Fresh Organic Tomatoes',
          category: 'vegetables' as 'fertilizers' | 'pesticides' | 'seeds' | 'equipment' | 'tools',
          price: 45,
          description: 'Premium quality organic tomatoes, pesticide-free and freshly harvested.',
          images: ['https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400'],
          brand: 'Organic Farm',
          availability: [],
          specifications: {},
          ratings: { average: 4.5, count: 0 },
          reviews: [],
          sellerId: 'farmer1',
          sellerName: 'Rajesh Kumar',
          tags: ['organic', 'fresh'],
          featured: false
        },
        quantity: 50,
        selectedLocation: 'Punjab, India'
      }
    ],
    totalAmount: 45 * 50,
    status: 'pending',
    deliveryAddress: '123 Main Street, Delhi, India - 110001',
    orderDate: '2024-01-14',
    estimatedDelivery: '2024-01-17',
    trackingNumber: 'TRK456789123'
  },
  {
    id: 'order-004',
    userId: 'farmer1',
    items: [
      {
        productId: '1',
        product: {
          id: '1',
          name: 'Fresh Organic Tomatoes',
          category: 'vegetables' as 'fertilizers' | 'pesticides' | 'seeds' | 'equipment' | 'tools',
          price: 45,
          description: 'Premium quality organic tomatoes, pesticide-free and freshly harvested.',
          images: ['https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400'],
          brand: 'Organic Farm',
          availability: [],
          specifications: {},
          ratings: { average: 4.5, count: 0 },
          reviews: [],
          sellerId: 'farmer1',
          sellerName: 'Rajesh Kumar',
          tags: ['organic', 'fresh'],
          featured: false
        },
        quantity: 50,
        selectedLocation: 'Punjab, India'
      }
    ],
    totalAmount: 45 * 50,
    status: 'confirmed',
    deliveryAddress: '789 Farm Road, Punjab, India - 141001',
    orderDate: '2024-01-13',
    estimatedDelivery: '2024-01-16',
    trackingNumber: 'TRK789123456'
  }
];
