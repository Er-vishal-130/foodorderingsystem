"use client";

import { ordersData as staticOrdersData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';
import { TimeAgo } from '@/components/app/TimeAgo';
import { useEffect, useState } from 'react';
import type { Order } from '@/lib/types';

const statusColors: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
  'Order Received': 'default',
  'Being Prepared': 'outline',
  'Ready': 'secondary',
  'Served': 'destructive', // Using destructive to represent a completed action that needs attention (payment)
};

export default function OrdersPage() {
  const [ordersData, setOrdersData] = useState<Order[]>([]);

  useEffect(() => {
    // Load data on the client-side to prevent hydration mismatches
    setOrdersData(staticOrdersData);
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="font-headline text-3xl mb-6">Active Orders</h1>
      <Card>
        <CardHeader>
          <CardTitle>Incoming Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Table</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ordersData.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.tableId}</TableCell>
                  <TableCell>{order.items.map(i => `${i.quantity}x ${i.item.name}`).join(', ')}</TableCell>
                  <TableCell className="text-right">{formatCurrency(order.total)}</TableCell>
                  <TableCell>
                    <Badge variant={statusColors[order.status] || 'default'}>{order.status}</Badge>
                  </TableCell>
                  <TableCell><TimeAgo timestamp={order.timestamp} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
