"use client";

import { useCart } from "@/lib/cart";
import { ChefHat, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { CartSheet } from "./CartSheet";
import { User } from "firebase/auth";

export function Header({ tableId }: { tableId: string, user?: User | null }) {
  const { cartItems } = useCart();
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:justify-between sm:space-x-0">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-bold">Scan N Order</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-4">
            <div className="font-medium text-sm text-muted-foreground">Table #{tableId}</div>
            <CartSheet>
              <button className="relative flex items-center justify-center rounded-full p-2 transition-colors hover:bg-secondary">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {itemCount}
                  </span>
                )}
                <span className="sr-only">Open cart</span>
              </button>
            </CartSheet>
          </nav>
        </div>
      </div>
    </header>
  );
}
