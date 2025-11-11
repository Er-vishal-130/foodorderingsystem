"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { MinusCircle, PlusCircle, ShoppingCart, Trash2, X } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { ScrollArea } from "../ui/scroll-area";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { CustomerDetailsForm } from "./CustomerDetailsForm";

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const params = useParams();
  const tableId = params.tableId as string;
  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);

  const handlePlaceOrder = (customerDetails: { name: string; phone: string }) => {
    if (cartItems.length === 0) return;
    const orderId = `ORD-${Date.now()}`;
    // In a real app, you'd save the order to a database here.
    // We'll use localStorage to persist the order for the demo.
    localStorage.setItem(`order-${orderId}`, JSON.stringify({ items: cartItems, total: cartTotal, tableId, customerDetails }));
    clearCart();
    setIsInfoDialogOpen(false);
    router.push(`/table/${tableId}/order/${orderId}`);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">Your Order</SheetTitle>
        </SheetHeader>
        <Separator />
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-1 -mx-6">
              <div className="px-6">
                {cartItems.map(({ item, quantity }) => (
                  <div key={item.id} className="flex items-start justify-between py-4">
                    <div className="flex items-start gap-4">
                      <Image
                        src={item.image.imageUrl}
                        alt={item.name}
                        width={80}
                        height={60}
                        className="rounded-md object-cover"
                      />
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{formatCurrency(item.price)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, quantity - 1)} className="text-muted-foreground hover:text-primary transition-colors"><MinusCircle className="w-5 h-5"/></button>
                          <span className="w-6 text-center font-bold">{quantity}</span>
                          <button onClick={() => updateQuantity(item.id, quantity + 1)} className="text-muted-foreground hover:text-primary transition-colors"><PlusCircle className="w-5 h-5"/></button>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <p className="font-bold">{formatCurrency(item.price * quantity)}</p>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <Separator />
            <SheetFooter className="mt-4">
                <div className="w-full space-y-4">
                    <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(cartTotal)}</span>
                    </div>
                    <Dialog open={isInfoDialogOpen} onOpenChange={setIsInfoDialogOpen}>
                        <DialogTrigger asChild>
                            <Button size="lg" className="w-full text-lg">
                                Place Order
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Customer Information</DialogTitle>
                                <DialogDescription>Please provide your details to finalize the order.</DialogDescription>
                            </DialogHeader>
                            <CustomerDetailsForm onSave={handlePlaceOrder} />
                        </DialogContent>
                    </Dialog>
                </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
            <ShoppingCart className="w-16 h-16 text-muted-foreground/50" />
            <h3 className="font-headline text-xl">Your cart is empty</h3>
            <p className="text-muted-foreground">Add some delicious items from the menu to get started.</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
