"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/lib/cart";
import { MenuItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { PlusCircle } from "lucide-react";
import Image from "next/image";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { addToCart } = useCart();

  return (
    <Card className="flex flex-col overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="aspect-[3/2] relative w-full">
          <Image
            src={item.image.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            data-ai-hint={item.image.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <CardTitle className="font-headline text-xl mb-1">{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold text-primary">{formatCurrency(item.price)}</p>
        <Button onClick={() => addToCart(item)}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add
        </Button>
      </CardFooter>
    </Card>
  );
}
