'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/components/cart-context';

interface Product {
  id: string;
  name: string;
  price: number;
  stock_quantity: number;
  farmer_id: string;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const [isAdding, setIsAdding] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    setIsAdding(true);
    
    try {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        stock_quantity: product.stock_quantity,
        farmer_id: product.farmer_id
      });
      
      toast.success(`${product.name} added to cart!`);
      
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Button 
      size="sm" 
      onClick={handleAddToCart}
      disabled={isAdding || product.stock_quantity === 0}
    >
      <ShoppingCart className="h-4 w-4 mr-2" />
      {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
    </Button>
  );
} 