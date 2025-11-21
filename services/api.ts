import { Product, Order, User, DashboardStats } from '../types';

// Mock Data with realistic Unsplash images for Self Defense theme
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'X7 Tactical Stun Baton',
    description: 'Military-grade heavy duty stun baton with blinding LED flashlight. Constructed from aircraft aluminum alloy for maximum durability in combat situations.',
    price: 45000,
    stock: 15,
    categoryId: 1,
    slug: 'x7-tactical-stun-baton',
    tags: ['stun', 'tactical', 'defense', 'heavy-duty'],
    image: 'https://images.unsplash.com/photo-1585316878332-8b0d589c75d5?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    isFeatured: true
  },
  {
    id: '2',
    title: 'Viper Pepper Gel MK-3',
    description: 'Professional grade pepper gel with UV marking dye. Gel delivery system prevents blowback and increases range up to 15 feet.',
    price: 12000,
    stock: 50,
    categoryId: 1,
    slug: 'viper-pepper-gel',
    tags: ['pepper', 'spray', 'defense', 'non-lethal'],
    image: 'https://images.unsplash.com/photo-1584272607277-38a854d5c43e?q=80&w=800&auto=format&fit=crop',
    rating: 4.5,
    isFeatured: true
  },
  {
    id: '3',
    title: 'BlackOps Tactical Pen',
    description: 'Discreet self-defense tool made of tungsten steel. Features a glass breaker tip and writes smoothly. Perfect for everyday carry.',
    price: 8500,
    stock: 30,
    categoryId: 2,
    slug: 'blackops-tactical-pen',
    tags: ['stealth', 'pen', 'tool', 'edc'],
    image: 'https://images.unsplash.com/photo-1594863744225-d9349940c58e?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    isFeatured: false
  },
  {
    id: '4',
    title: 'Guardian 130dB Alarm',
    description: 'Ear-piercing 130dB personal alarm with LED strobe light. Pull-pin activation for immediate emergency signaling.',
    price: 5000,
    stock: 100,
    categoryId: 2,
    slug: 'guardian-alarm',
    tags: ['alarm', 'safety', 'electronics'],
    image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=800&auto=format&fit=crop',
    rating: 4.2,
    isFeatured: false
  },
  {
    id: '5',
    title: 'Kevlar Cut-Resistant Gloves',
    description: 'High-performance tactical gloves featuring Kevlar lining for cut resistance and reinforced knuckles for impact protection.',
    price: 18000,
    stock: 25,
    categoryId: 3,
    slug: 'kevlar-gloves',
    tags: ['wearable', 'armor', 'gloves', 'tactical'],
    image: 'https://images.unsplash.com/photo-1605518216938-7f31b8af784a?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    isFeatured: true
  },
  {
    id: '6',
    title: 'NightOwl 2000L Flashlight',
    description: '2000 lumen tactical flashlight with strobe mode and crenellated strike bezel. Waterproof and shock resistant.',
    price: 22000,
    stock: 40,
    categoryId: 2,
    slug: 'nightowl-flashlight',
    tags: ['light', 'tactical', 'edc'],
    image: 'https://images.unsplash.com/photo-1542345016-7d46c89414c4?q=80&w=800&auto=format&fit=crop',
    rating: 4.6,
    isFeatured: false
  },
  {
    id: '7',
    title: 'Covert Body Armor Vest',
    description: 'Lightweight concealable body armor. Provides protection against handgun threats. Breathable mesh lining for comfort.',
    price: 150000,
    stock: 5,
    categoryId: 3,
    slug: 'covert-vest',
    tags: ['armor', 'vest', 'protection'],
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    isFeatured: true
  }
];

const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-001',
    status: 'DELIVERED',
    total: 57000,
    items: [{ productId: '1', productName: 'Titan Stun Baton', quantity: 1, price: 45000 }, { productId: '2', productName: 'Viper Pepper Gel', quantity: 1, price: 12000 }],
    customer: { name: 'John Doe', email: 'john@example.com', address: '123 Lagos St', city: 'Lagos' },
    createdAt: '2023-10-15T10:00:00Z'
  },
  {
    id: 'ord-002',
    status: 'PENDING',
    total: 8500,
    items: [{ productId: '3', productName: 'Shadow Tactical Pen', quantity: 1, price: 8500 }],
    customer: { name: 'Jane Smith', email: 'jane@example.com', address: '45 Abuja Rd', city: 'Abuja' },
    createdAt: '2023-10-26T14:30:00Z'
  },
  {
    id: 'ord-003',
    status: 'PAID',
    total: 172000,
    items: [{ productId: '7', productName: 'Covert Body Armor Vest', quantity: 1, price: 150000 }, { productId: '6', productName: 'NightOwl Flashlight', quantity: 1, price: 22000 }],
    customer: { name: 'Mike Johnson', email: 'mike@example.com', address: '10 Victoria Island', city: 'Lagos' },
    createdAt: '2023-11-01T09:15:00Z'
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  products: {
    list: async (query?: string, categoryId?: number): Promise<Product[]> => {
      await delay(600);
      let filtered = [...MOCK_PRODUCTS];
      if (query) {
        const q = query.toLowerCase();
        filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }
      if (categoryId) {
        filtered = filtered.filter(p => p.categoryId === categoryId);
      }
      return filtered;
    },
    get: async (id: string): Promise<Product | null> => {
      await delay(300);
      return MOCK_PRODUCTS.find(p => p.id === id) || null;
    },
    create: async (product: Omit<Product, 'id'>): Promise<Product> => {
      await delay(800);
      const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
      MOCK_PRODUCTS.unshift(newProduct);
      return newProduct;
    },
    update: async (id: string, product: Partial<Product>): Promise<Product | null> => {
        await delay(800);
        const index = MOCK_PRODUCTS.findIndex(p => p.id === id);
        if (index > -1) {
            MOCK_PRODUCTS[index] = { ...MOCK_PRODUCTS[index], ...product };
            return MOCK_PRODUCTS[index];
        }
        return null;
    },
    delete: async (id: string): Promise<void> => {
      await delay(500);
      const index = MOCK_PRODUCTS.findIndex(p => p.id === id);
      if (index > -1) MOCK_PRODUCTS.splice(index, 1);
    }
  },
  auth: {
    login: async (email: string): Promise<User> => {
      await delay(1000);
      // Mock admin login for demo purposes if email contains 'admin'
      if (email.includes('admin')) {
        return { id: 'admin-1', email, name: 'Commander', role: 'ADMIN' };
      }
      return { id: 'user-1', email, name: 'Operative', role: 'USER' };
    }
  },
  orders: {
    create: async (orderData: any): Promise<Order> => {
      await delay(1500);
      const newOrder: Order = {
        id: `ord-${Math.random().toString(36).substr(2, 6)}`,
        status: 'PENDING',
        total: orderData.items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0),
        items: orderData.items,
        customer: orderData.customer,
        createdAt: new Date().toISOString()
      };
      MOCK_ORDERS.unshift(newOrder);
      return newOrder;
    },
    list: async (): Promise<Order[]> => {
      await delay(500);
      return [...MOCK_ORDERS];
    },
    updateStatus: async (id: string, status: Order['status']): Promise<void> => {
      await delay(400);
      const order = MOCK_ORDERS.find(o => o.id === id);
      if (order) order.status = status;
    }
  },
  analytics: {
    getDashboard: async (): Promise<DashboardStats> => {
      await delay(500);
      return {
        totalSales: MOCK_ORDERS.reduce((acc, o) => acc + o.total, 0),
        totalOrders: MOCK_ORDERS.length,
        totalProducts: MOCK_PRODUCTS.length,
        recentOrders: MOCK_ORDERS.slice(0, 5),
        salesData: [
          { name: 'Mon', value: 40000 },
          { name: 'Tue', value: 30000 },
          { name: 'Wed', value: 20000 },
          { name: 'Thu', value: 27800 },
          { name: 'Fri', value: 18900 },
          { name: 'Sat', value: 23900 },
          { name: 'Sun', value: 34900 },
        ]
      };
    }
  }
};