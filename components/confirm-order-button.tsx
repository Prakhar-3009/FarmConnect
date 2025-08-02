'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface ConfirmOrderButtonProps {
  orderId: string;
}

export default function ConfirmOrderButton({ orderId }: ConfirmOrderButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const router = useRouter();

  const handleConfirm = async () => {
    setIsConfirming(true);
    
    try {
      const response = await fetch(`/api/farmer/orders/${orderId}/confirm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Order confirmed successfully!');
        router.refresh(); // Refresh the page to show updated status
      } else {
        toast.error(result.error || 'Failed to confirm order');
      }
    } catch (error) {
      console.error('Error confirming order:', error);
      toast.error('Failed to confirm order. Please try again.');
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <Button 
      size="sm" 
      className="bg-green-600 hover:bg-green-700"
      onClick={handleConfirm}
      disabled={isConfirming}
    >
      <CheckCircle className="h-4 w-4 mr-2" />
      {isConfirming ? 'Confirming...' : 'Confirm Order'}
    </Button>
  );
} 