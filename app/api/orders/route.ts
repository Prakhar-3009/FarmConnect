import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { createOrder, getProduct } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const userId = await requireAuth();
    const body = await request.json();

    const { product_id, quantity, total_price } = body;

    if (!product_id || !quantity || !total_price) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    // Validate quantity
    if (quantity <= 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Quantity must be greater than 0' 
      }, { status: 400 });
    }

    // Get product to validate stock
    const product = await getProduct(product_id);
    if (!product) {
      return NextResponse.json({ 
        success: false, 
        error: 'Product not found' 
      }, { status: 404 });
    }

    // Check if product is active
    if (!product.is_active) {
      return NextResponse.json({ 
        success: false, 
        error: 'Product is not available' 
      }, { status: 400 });
    }

    // Check stock availability
    if (product.stock_quantity < quantity) {
      return NextResponse.json({ 
        success: false, 
        error: `Only ${product.stock_quantity} items available in stock` 
      }, { status: 400 });
    }

    // Validate total price
    const expectedTotal = product.price * quantity;
    if (Math.abs(expectedTotal - total_price) > 0.01) { // Allow for small floating point differences
      return NextResponse.json({ 
        success: false, 
        error: 'Price mismatch detected' 
      }, { status: 400 });
    }

    const orderData = {
      buyer_id: userId,
      product_id,
      quantity,
      total_price,
      status: 'pending' as const
    };

    const success = await createOrder(orderData);

    if (!success) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to create order' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Order created successfully' 
    });

  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 