import { redirect } from 'next/navigation';
import { requireAuth } from '@/lib/auth';
import { getOrders, getFarmerRequests } from '@/lib/database';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Package, 
  UserCheck,
  Clock,
  User,
  Heart,
  Star
} from 'lucide-react';
import Link from 'next/link';

export default async function UserDashboardPage() {
  let userId: string;
  
  try {
    userId = await requireAuth();
  } catch (error) {
    redirect('/sign-in');
  }
  const [orders, pendingRequests] = await Promise.all([
    getOrders(userId),
    getFarmerRequests('pending')
  ]);

  const userRequest = pendingRequests.find(req => req.user_id === userId);
  const totalSpent = orders.reduce((sum, order) => sum + order.total_price, 0);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">User Dashboard</h1>
          <p className="text-muted-foreground">
            Track your orders and explore the marketplace
          </p>
        </div>
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 text-gray-500" />
          <Badge className="bg-gray-100 text-gray-800">User</Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Total purchases
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {orders.filter(o => o.status === 'pending').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting delivery
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Farmer Status</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {userRequest ? 'Pending' : 'Not Applied'}
            </div>
            <p className="text-xs text-muted-foreground">
              Application status
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Browse Marketplace
            </CardTitle>
            <CardDescription>
              Discover fresh products from local farmers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/marketplace">
              <Button className="w-full">
                <Package className="h-4 w-4 mr-2" />
                Shop Now
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              My Orders
            </CardTitle>
            <CardDescription>
              Track your order history and status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {orders.length} total orders
              </p>
              <Link href="/orders">
                <Button className="w-full" variant="outline">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  View Orders
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5" />
              Become a Farmer
            </CardTitle>
            <CardDescription>
              Start selling your products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {userRequest ? (
                <>
                  <p className="text-sm text-muted-foreground">
                    Application pending review
                  </p>
                  <Button className="w-full" variant="outline" disabled>
                    <Clock className="h-4 w-4 mr-2" />
                    Under Review
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">
                    Apply to sell products
                  </p>
                  <Link href="/farmer-request">
                    <Button className="w-full" variant="outline">
                      <UserCheck className="h-4 w-4 mr-2" />
                      Apply Now
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              Your latest purchases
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
                <div className="text-center py-8">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No orders yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Start shopping to see your orders here
                  </p>
                  <Link href="/marketplace">
                    <Button className="mt-4">
                      Browse Marketplace
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Farmer Application</CardTitle>
            <CardDescription>
              Your application to become a farmer
            </CardDescription>
          </CardHeader>
          <CardContent>
            {userRequest ? (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-blue-500" />
                    <span className="font-medium text-blue-800">Application Pending</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Your application is under review. We'll notify you once it's processed.
                  </p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Submitted:</span> {new Date(userRequest.created_at).toLocaleDateString()}
                  </div>
                  <div>
                    <span className="font-medium">Farming Type:</span> {userRequest.farming_type}
                  </div>
                  <div>
                    <span className="font-medium">Location:</span> {userRequest.location}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <UserCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Not applied yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Apply to start selling your products
                </p>
                <Link href="/farmer-request">
                  <Button className="mt-4">
                    Apply to Become a Farmer
                  </Button>
                </Link>
              </div>
            )}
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