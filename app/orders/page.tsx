import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, Clock, CheckCircle, XCircle } from "lucide-react"
import { getOrders, getProducts } from "@/lib/database"
import { requireAuth } from "@/lib/auth"
import { Order } from "@/lib/types"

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

export default async function OrdersPage() {
  let orders: Order[] = [];
  let products: any[] = [];
  
  try {
    const userId = await requireAuth();
    [orders, products] = await Promise.all([
      getOrders(userId),
      getProducts()
    ]);
  } catch (error) {
    // User not authenticated, show empty state
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">Track your order history and current purchases</p>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {/* Current Orders */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Orders</h2>
            <div className="space-y-4">
              {orders.filter(order => order.status === 'pending' || order.status === 'confirmed').map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5 text-green-600" />
                        Order #{order.id.slice(0, 8)}
                      </CardTitle>
                      <Badge className={getOrderStatusBadge(order.status)}>
                        <Clock className="h-3 w-3 mr-1" />
                        {order.status}
                      </Badge>
                    </div>
                    <CardDescription>Placed on {new Date(order.created_at).toLocaleDateString()}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>
                          {(() => {
                            const product = products.find(p => p.id === order.product_id);
                            return product ? product.name : `Product ID: ${order.product_id.slice(0, 8)}`;
                          })()}
                        </span>
                        <span className="font-medium">${order.total_price}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Quantity: {order.quantity}</span>
                        <span className="text-sm text-gray-500">Order ID: {order.id.slice(0, 8)}</span>
                      </div>
                      <div className="border-t pt-3">
                        <div className="flex justify-between items-center font-bold">
                          <span>Total</span>
                          <span>${order.total_price}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm">Track Order</Button>
                      <Button variant="outline" size="sm">Contact Seller</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Past Orders */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Past Orders</h2>
            <div className="space-y-4">
              {orders.filter(order => order.status === 'delivered' || order.status === 'cancelled').map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5 text-green-600" />
                        Order #{order.id.slice(0, 8)}
                      </CardTitle>
                      <Badge className={getOrderStatusBadge(order.status)}>
                        {order.status === 'delivered' ? <CheckCircle className="h-3 w-3 mr-1" /> : <XCircle className="h-3 w-3 mr-1" />}
                        {order.status}
                      </Badge>
                    </div>
                    <CardDescription>
                      {order.status === 'delivered' ? 'Delivered' : 'Cancelled'} on {new Date(order.updated_at).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>
                          {(() => {
                            const product = products.find(p => p.id === order.product_id);
                            return product ? product.name : `Product ID: ${order.product_id.slice(0, 8)}`;
                          })()}
                        </span>
                        <span className="font-medium">${order.total_price}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Quantity: {order.quantity}</span>
                        <span className="text-sm text-gray-500">Order ID: {order.id.slice(0, 8)}</span>
                      </div>
                      <div className="border-t pt-3">
                        <div className="flex justify-between items-center font-bold">
                          <span>Total</span>
                          <span>${order.total_price}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm">Reorder</Button>
                      {order.status === 'delivered' && (
                        <Button variant="outline" size="sm">Leave Review</Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-600 mb-6">Start shopping to see your orders here</p>
          <Button asChild>
            <a href="/marketplace">Browse Marketplace</a>
          </Button>
        </div>
      )}
    </div>
  )
} 