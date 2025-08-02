import { NextRequest, NextResponse } from 'next/server';
import { requireFarmer } from '@/lib/auth';
import { updateOrderStatus, getProduct, getOrder } from '@/lib/database';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  try {
    const result = await requireFarmer();
    const farmerId = result.userId;
    const { orderId } = await params;

    // Get the order to verify it belongs to this farmer
    const order = await getOrder(orderId);
    if (!order) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order not found' 
      }, { status: 404 });
    }

    // Get the product to verify it belongs to this farmer
    const product = await getProduct(order.product_id);
    if (!product || product.farmer_id !== farmerId) {
      return NextResponse.json({ 
        success: false, 
        error: 'You can only cancel orders for your own products' 
      }, { status: 403 });
    }

    // Only allow cancellation of pending orders
    if (order.status !== 'pending') {
      return NextResponse.json({ 
        success: false, 
        error: 'Only pending orders can be cancelled' 
      }, { status: 400 });
    }

    // Update order status to cancelled
    const success = await updateOrderStatus(orderId, 'cancelled');

    if (!success) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to cancel order' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Order cancelled successfully' 
    });

  } catch (error) {
    console.error('Error cancelling order:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 