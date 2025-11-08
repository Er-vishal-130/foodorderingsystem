"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CreditCard, Landmark, Wallet, CircleDollarSign } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  { id: "upi", name: "UPI", icon: Landmark },
  { id: "card", name: "Credit/Debit Card", icon: CreditCard },
  { id: "wallet", name: "Wallets", icon: Wallet },
  { id: "cash", name: "Cash", icon: CircleDollarSign },
];

const paymentImage = PlaceHolderImages.find(p => p.id === 'payment-hero');

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { tableId, orderId } = params;
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    const storedOrder = localStorage.getItem(`order-${orderId}`);
    if (storedOrder) {
      const order = JSON.parse(storedOrder);
      setTotal(order.total);
    }
  }, [orderId]);

  const handlePayment = () => {
    toast({
      title: "Payment Successful!",
      description: "Thank you for your order. We hope to see you again soon!",
    });
    router.push(`/table/${tableId}/order/${orderId}/confirmation`);
  }

  if (total === null) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="grid md:grid-cols-2 overflow-hidden">
        <div className="p-8 flex flex-col">
          <CardHeader className="p-0 mb-8">
            <CardTitle className="font-headline text-3xl">Complete Your Payment</CardTitle>
            <CardDescription>Select a payment method to finalize your order.</CardDescription>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <div className="flex justify-between items-baseline mb-6 pb-6 border-b">
                <span className="text-muted-foreground text-lg">Amount to Pay</span>
                <span className="font-bold text-4xl text-primary">{formatCurrency(total)}</span>
            </div>
            <RadioGroup defaultValue="card" className="space-y-4">
              {paymentMethods.map((method) => (
                <Label key={method.id} htmlFor={method.id} className="flex items-center gap-4 rounded-md border p-4 hover:bg-secondary/50 transition-colors cursor-pointer has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10">
                  <method.icon className="h-6 w-6 text-primary" />
                  <span className="font-semibold flex-1">{method.name}</span>
                  <RadioGroupItem value={method.id} id={method.id} />
                </Label>
              ))}
            </RadioGroup>
          </CardContent>
          <Button size="lg" className="w-full mt-8 text-lg" onClick={handlePayment}>Pay Now</Button>
        </div>
        <div className="relative min-h-[300px] hidden md:block">
            {paymentImage && 
                <Image src={paymentImage.imageUrl} alt={paymentImage.description} layout="fill" className="object-cover" />
            }
        </div>
      </Card>
    </div>
  );
}
