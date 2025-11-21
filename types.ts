export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  categoryId: number;
  slug: string;
  tags: string[];
  image: string;
  rating?: number;
  isFeatured?: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  total: number;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
  };
  createdAt: string;
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  recentOrders: Order[];
  salesData: { name: string; value: number }[];
}

export interface AuthResponse {
  token: string;
  user: User;
}