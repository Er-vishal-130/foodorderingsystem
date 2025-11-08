import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ConfirmationPage({ params }: { params: { tableId: string } }) {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md text-center shadow-lg">
        <CardHeader>
          <div className="mx-auto w-fit">
            <CheckCircle2 className="h-16 w-16 text-green-500 animate-in fade-in zoom-in-50 duration-500" />
          </div>
          <CardTitle className="font-headline text-3xl mt-4">Payment Successful!</CardTitle>
          <CardDescription className="pt-2">
            Thank you for dining with us. Your digital receipt has been generated.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">We hope you enjoyed your meal. We look forward to serving you again!</p>
          <Button asChild size="lg" className="w-full">
            <Link href={`/table/${params.tableId}/menu`}>
              Start a New Order
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
