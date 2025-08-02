import { redirect } from 'next/navigation';
import { requireFarmer } from '@/lib/auth';
import { getProducts, getOrders } from '@/lib/database';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  ShoppingCart, 
  Plus,
  TrendingUp,
  UserCheck,
  DollarSign,
  Edit,
  Trash2
} from 'lucide-react';
import Link from 'next/link';
import DeleteProductButton from '@/components/delete-product-button';

export default async function FarmerDashboardPage() {
  let userId: string;
  
  try {
    const result = await requireFarmer();
    userId = result.userId;
  } catch (error) {
    redirect('/dashboard');
  }
  const [products, orders] = await Promise.all([
    getProducts(userId),
    getOrders() // We'll filter by farmer's products later
  ]);

  const activeProducts = products.filter(p => p.is_active);
  const totalRevenue = products.reduce((sum, p) => sum + (p.price * p.stock_quantity), 0);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Farmer Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your products and track your sales
          </p>
        </div>
        <div className="flex items-center gap-2">
          <UserCheck className="h-5 w-5 text-green-500" />
          <Badge className="bg-green-100 text-green-800">Farmer</Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProducts.length}</div>
            <p className="text-xs text-muted-foreground">
              Currently listed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground">
              All time orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Potential earnings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(products.map(p => p.category)).size}
            </div>
            <p className="text-xs text-muted-foreground">
              Product categories
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add Product
            </CardTitle>
            <CardDescription>
              List a new product for sale
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/farmer/products/new">
              <Button className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add New Product
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              My Products
            </CardTitle>
            <CardDescription>
              Manage your product listings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {products.length} total products
              </p>
              <Link href="/farmer/products">
                <Button className="w-full" variant="outline">
                  <Package className="h-4 w-4 mr-2" />
                  View Products
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Orders
            </CardTitle>
            <CardDescription>
              View and manage incoming orders
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {orders.length} total orders
              </p>
              <Link href="/farmer/orders">
                <Button className="w-full" variant="outline">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  View Orders
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Active Products</CardTitle>
            <CardDescription>
              Your currently listed products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeProducts.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ${product.price} • {product.stock_quantity} in stock
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">
                      {product.category}
                    </Badge>
                    <Link href={`/farmer/products/${product.id}/edit`}>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </Link>
                    <DeleteProductButton productId={product.id} />
                  </div>
                </div>
              ))}
              {activeProducts.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No active products yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              Latest orders for your products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Order #{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-muted-foreground">
                      ${order.total_price} • {order.quantity} items
                    </p>
                  </div>
                  <Badge className={getOrderStatusBadge(order.status)}>
                    {order.status}
                  </Badge>
                </div>
              ))}
              {orders.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No orders yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function getOrderStatusBadge(status: string) {
  const variants = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return variants[status as keyof typeof variants] || variants.pending;
} 