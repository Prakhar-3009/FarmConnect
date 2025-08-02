'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface CancelOrderButtonProps {
  orderId: string;
}

export default function CancelOrderButton({ orderId }: CancelOrderButtonProps) {
  const [isCancelling, setIsCancelling] = useState(false);
  const router = useRouter();

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    setIsCancelling(true);
    
    try {
      const response = await fetch(`/api/farmer/orders/${orderId}/cancel`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Order cancelled successfully!');
        router.refresh(); // Refresh the page to show updated status
      } else {
        toast.error(result.error || 'Failed to cancel order');
      }
    } catch (error) {
      console.error('Error cancelling order:', error);
      toast.error('Failed to cancel order. Please try again.');
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <Button 
      size="sm" 
      variant="destructive"
      onClick={handleCancel}
      disabled={isCancelling}
    >
      <XCircle className="h-4 w-4 mr-2" />
      {isCancelling ? 'Cancelling...' : 'Cancel Order'}
    </Button>
  );
} 