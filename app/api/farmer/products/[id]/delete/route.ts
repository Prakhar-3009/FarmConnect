import { NextRequest, NextResponse } from 'next/server';
import { requireFarmer } from '@/lib/auth';
import { deleteProduct, getProducts } from '@/lib/database';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await requireFarmer();
    const { id: productId } = await params;

    // Get the product to verify ownership
    const products = await getProducts(userId);
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      return NextResponse.json({ 
        success: false, 
        error: 'Product not found or you do not have permission to delete it' 
      }, { status: 404 });
    }

    // Delete the product
    const deleted = await deleteProduct(productId);
    
    if (!deleted) {
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to delete product' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Product deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 });
  }
} 