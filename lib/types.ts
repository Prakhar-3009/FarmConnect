export type UserRole = 'user' | 'farmer' | 'admin';
export type RequestStatus = 'pending' | 'approved' | 'rejected';
export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface FarmerRequest {
  id: string;
  user_id: string;
  full_name: string;
  phone_number: string;
  location: string;
  farming_type: string;
  reason: string;
  status: RequestStatus;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  farmer_id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  stock_quantity: number;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  product_id: string;
  quantity: number;
  total_price: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

export interface ProductWithFarmer extends Product {
  farmer: {
    full_name: string;
    email: string;
  };
}

export interface OrderWithDetails extends Order {
  product: Product;
  buyer: {
    full_name: string;
    email: string;
  };
}

export interface DashboardStats {
  totalUsers: number;
  totalFarmers: number;
  totalProducts: number;
  totalOrders: number;
  pendingRequests: number;
  recentOrders: OrderWithDetails[];
  recentProducts: ProductWithFarmer[];
} 