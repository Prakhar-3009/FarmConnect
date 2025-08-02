import { createClient } from '@/lib/supabase/server';
import { UserProfile, FarmerRequest, Product, Order, UserRole, RequestStatus, OrderStatus } from '@/lib/types';

// User Profile Functions
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data;
}

export async function createUserProfile(userId: string, email: string, fullName?: string): Promise<UserProfile | null> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('user_profiles')
    .insert({
      id: userId,
      email: email,
      full_name: fullName || email,
      role: 'user'
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating user profile:', error);
    return null;
  }

  return data;
}

export async function updateUserRole(userId: string, role: UserRole): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('user_profiles')
    .update({ role })
    .eq('id', userId);

  if (error) {
    console.error('Error updating user role:', error);
    return false;
  }

  return true;
}

export async function getAllUsers(): Promise<UserProfile[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching users:', error);
    return [];
  }

  return data || [];
}

// Farmer Request Functions
export async function createFarmerRequest(request: Omit<FarmerRequest, 'id' | 'status' | 'created_at' | 'updated_at'>): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('farmer_requests')
    .insert(request);

  if (error) {
    console.error('Error creating farmer request:', error);
    return false;
  }

  return true;
}

export async function getFarmerRequests(status?: RequestStatus): Promise<FarmerRequest[]> {
  const supabase = await createClient();
  let query = supabase
    .from('farmer_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching farmer requests:', error);
    return [];
  }

  return data || [];
}

export async function updateFarmerRequestStatus(requestId: string, status: RequestStatus): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('farmer_requests')
    .update({ status })
    .eq('id', requestId);

  if (error) {
    console.error('Error updating farmer request status:', error);
    return false;
  }

  return true;
}

// Product Functions
export async function createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select();

  if (error) {
    console.error('Error creating product:', error);
    console.error('Product data:', product);
    return false;
  }

  console.log('Product created successfully:', data);
  return true;
}

export async function getProducts(farmerId?: string): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (farmerId) {
    query = query.eq('farmer_id', farmerId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

export async function getProduct(productId: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', productId)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

export async function updateProduct(productId: string, updates: Partial<Product>): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', productId);

  if (error) {
    console.error('Error updating product:', error);
    return false;
  }

  return true;
}

export async function deleteProduct(productId: string): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId);

  if (error) {
    console.error('Error deleting product:', error);
    return false;
  }

  return true;
}

// Order Functions
export async function createOrder(order: Omit<Order, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('orders')
    .insert(order);

  if (error) {
    console.error('Error creating order:', error);
    return false;
  }

  return true;
}

export async function getOrders(buyerId?: string): Promise<Order[]> {
  const supabase = await createClient();
  let query = supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (buyerId) {
    query = query.eq('buyer_id', buyerId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching orders:', error);
    return [];
  }

  return data || [];
}

export async function getOrder(orderId: string): Promise<Order | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single();

  if (error) {
    console.error('Error fetching order:', error);
    return null;
  }

  return data;
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
  const supabase = await createClient();
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId);

  if (error) {
    console.error('Error updating order status:', error);
    return false;
  }

  return true;
}

// Dashboard Stats
export async function getDashboardStats(): Promise<{
  totalUsers: number;
  totalFarmers: number;
  totalProducts: number;
  totalOrders: number;
  pendingRequests: number;
}> {
  const supabase = await createClient();

  const [
    { count: totalUsers },
    { count: totalFarmers },
    { count: totalProducts },
    { count: totalOrders },
    { count: pendingRequests }
  ] = await Promise.all([
    supabase.from('user_profiles').select('*', { count: 'exact', head: true }),
    supabase.from('user_profiles').select('*', { count: 'exact', head: true }).eq('role', 'farmer'),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('farmer_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending')
  ]);

  return {
    totalUsers: totalUsers || 0,
    totalFarmers: totalFarmers || 0,
    totalProducts: totalProducts || 0,
    totalOrders: totalOrders || 0,
    pendingRequests: pendingRequests || 0
  };
} 