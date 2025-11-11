'use client';

import { OrderStatusTracker } from '@/components/app/OrderStatusTracker';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { CartItem } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

type OrderDetails = {
  items: CartItem[];
  total: number;
  tableId: string;
};

export default function OrderPage() {
  const params = useParams();
  const { tableId, orderId } = params;
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Add loading state

  useEffect(() => {
    // This effect runs only on the client
    const storedOrder = localStorage.getItem(`order-${String(orderId)}`);
    if (storedOrder) {
      setOrder(JSON.parse(storedOrder));
    }
    setIsLoading(false); // Set loading to false after checking localStorage
  }, [orderId]);

  // During server render and initial client render, show a loading state
  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[60vh]">Loading order details...</div>;
  }

  // After loading, if order is still null, show a "not found" message
  if (!order) {
    return <div className="flex items-center justify-center min-h-[60vh]">Order not found.</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Track Your Order</CardTitle>
          <CardDescription>
            Order #{String(orderId).split('-')[1]} for Table #{tableId}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-bold mb-4 text-lg">Order Summary</h3>
            <div className="space-y-4">
              {order.items.map(({ item, quantity }) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      width={60}
                      height={40}
                      className="rounded-md object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {quantity}</p>
                    </div>
                  </div>
                  <p className="font-medium">{formatCurrency(item.price * quantity)}</p>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-xl">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-lg">Live Status</h3>
            <OrderStatusTracker
              onComplete={() => (
                <Button asChild size="lg" className="w-full mt-6 text-lg">
                  <Link href={`/table/${tableId}/order/${orderId}/payment`}>Proceed to Payment</Link>
                </Button>
              )}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
