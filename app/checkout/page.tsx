'use client';

import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handlePayment = async () => {
    if (items.length === 0) {
      toast({ title: 'Cart is empty' });
      return;
    }

    setLoading(true);

    try {
      // Create Razorpay order
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPrice }),
      });

      const order = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: 'INR',
        name: 'Aghora Fest',
        description: 'T-Shirt Payment',
        order_id: order.id,

        handler: async function (response: any) {
          const verify = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });

          const data = await verify.json();

          if (data.success) {
            clearCart();
            toast({ title: 'Payment Successful 🎉' });
          } else {
            toast({ title: 'Payment Failed', variant: 'destructive' });
          }
        },

        theme: {
          color: '#000',
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();

    } catch (err) {
      toast({ title: 'Error starting payment', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <p className="text-xl">Total: ₹{totalPrice}</p>

      <Button onClick={handlePayment} disabled={loading}>
        {loading ? 'Processing...' : 'Pay Now'}
      </Button>
    </div>
  );
}