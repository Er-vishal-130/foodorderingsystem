"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { analyticsData } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { formatCurrency } from '@/lib/utils';
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

type SalesData = {
  name: string;
  total: number;
};

const chartConfig = {
  total: {
    label: "Sales",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  const [salesData, setSalesData] = useState<SalesData[]>([]);

  useEffect(() => {
    // Generate random sales data only on the client-side to avoid hydration errors
    const generateSalesData = () => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      return days.map(day => ({
        name: day,
        total: Math.floor(Math.random() * 5000) + 1000
      }));
    };
    setSalesData(generateSalesData());
  }, []);


  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="font-headline text-3xl mb-6">Sales & Analytics</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Sales</CardTitle>
            <CardDescription>Total revenue for the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            {salesData.length > 0 && (
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                  <BarChart accessibilityLayer data={salesData}>
                      <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                      <ChartTooltip 
                          content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} />} 
                          cursor={{ fill: 'hsl(var(--secondary))' }}
                      />
                      <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
                  </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Popular Items</CardTitle>
            <CardDescription>Top-selling items this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {analyticsData.popularItems.map((item, index) => (
                <li key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-lg text-primary">{index + 1}</span>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <Badge variant="secondary">{item.count} sold</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
