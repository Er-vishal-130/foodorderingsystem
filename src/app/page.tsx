import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UtensilsCrossed } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="absolute inset-0 bg-repeat bg-center opacity-5" style={{backgroundImage: "url('/spices.svg')"}}></div>
      <Card className="w-full max-w-md shadow-2xl z-10 border-2">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary rounded-full p-3 w-fit -mt-16 mb-4 border-4 border-card">
            <UtensilsCrossed className="w-10 h-10 text-primary-foreground" />
          </div>
          <CardTitle className="font-headline text-4xl">Scan N Order</CardTitle>
          <CardDescription className="font-body text-base text-muted-foreground pt-2">
            Your seamless dining experience starts here.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center p-6 pt-2">
          <p className="mb-8 font-body">
            Scan the QR code on your table to view the menu and place your order instantly.
          </p>
          <Button asChild size="lg" className="w-full text-lg font-bold">
            <Link href="/table/1/menu">
              Simulate QR Scan (Table 1)
            </Link>
          </Button>
        </CardContent>
      </Card>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground z-10">
        <p>Powered by AI-driven recommendations</p>
      </footer>
    </main>
  );
}
