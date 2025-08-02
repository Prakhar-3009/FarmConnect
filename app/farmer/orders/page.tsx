import { redirect } from 'next/navigation';
import { requireFarmer } from '@/lib/auth';
import { getOrders, getProducts } from '@/lib/database';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Package,
  User,
  Calendar,
  DollarSign
} from 'lucide-react';
import ConfirmOrderButton from '@/components/confirm-order-button';
import CancelOrderButton from '@/components/cancel-order-button';

function getOrderStatusBadge(status: string) {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'confirmed':
      return 'bg-blue-100 text-blue-800';
    case 'shipped':
      return 'bg-purple-100 text-purple-800';
    case 'delivered':
      return 'bg-green-100 text-green-800';
    case 'cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export default async function FarmerOrdersPage() {
  let userId: string;
  
  try {
    const result = await requireFarmer();
    userId = result.userId;
  } catch (error) {
    redirect('/dashboard');
  }

  const [orders, products] = await Promise.all([
    getOrders(),
    getProducts(userId)
  ]);

  // Filter orders for products owned by this farmer
  const farmerProductIds = products.map(p => p.id);
  const farmerOrders = orders.filter(order => 
    farmerProductIds.includes(order.product_id)
  );

  const pendingOrders = farmerOrders.filter(o => o.status === 'pending');
  const confirmedOrders = farmerOrders.filter(o => o.status === 'confirmed');
  const shippedOrders = farmerOrders.filter(o => o.status === 'shipped');
  const deliveredOrders = farmerOrders.filter(o => o.status === 'delivered');

  const totalRevenue = farmerOrders.reduce((sum, order) => sum + order.total_price, 0);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-muted-foreground">
            View and manage orders for your products
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-green-500" />
          <Badge className="bg-green-100 text-green-800">
            {farmerOrders.length} Orders
          </Badge>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{farmerOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              All time orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting confirmation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{confirmedOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              Ready to ship
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shipped</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{shippedOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              In transit
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Total earnings
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Orders List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>
            Latest orders for your products
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {farmerOrders.length > 0 ? (
              farmerOrders.map((order) => {
                const product = products.find(p => p.id === order.product_id);
                return (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">
                            {product?.name || 'Product not found'}
                          </span>
                          <Badge className={getOrderStatusBadge(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            Order #{order.id.slice(0, 8)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(order.created_at).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <ShoppingCart className="h-3 w-3" />
                            Qty: {order.quantity}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">
                          ${order.total_price}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {order.quantity} × ${(order.total_price / order.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>
                    
                    {order.status === 'pending' && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex gap-2">
                          <ConfirmOrderButton orderId={order.id} />
                          <CancelOrderButton orderId={order.id} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No orders yet
                </h3>
                <p className="text-muted-foreground">
                  Orders for your products will appear here
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

 