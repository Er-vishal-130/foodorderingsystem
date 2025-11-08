"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { UtensilsCrossed, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [tableNumber, setTableNumber] = useState("");
  const router = useRouter();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  const handleGoToTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (tableNumber.trim()) {
      router.push(`/table/${tableNumber}/menu`);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mx-auto" />
            <Skeleton className="h-4 w-1/2 mx-auto mt-2" />
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-11 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="absolute top-4 right-4 z-20">
          <Button variant="ghost" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
      </div>
      <div className="absolute inset-0 bg-repeat bg-center opacity-5" style={{backgroundImage: "url('/spices.svg')"}}></div>
      <Card className="w-full max-w-md shadow-2xl z-10 border-2">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary rounded-full p-3 w-fit -mt-16 mb-4 border-4 border-card">
            <UtensilsCrossed className="w-10 h-10 text-primary-foreground" />
          </div>
          <CardTitle className="font-headline text-4xl">Welcome, {user.displayName || user.email}</CardTitle>
          <CardDescription className="font-body text-base text-muted-foreground pt-2">
            Your seamless dining experience starts here.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center p-6 pt-2">
          <p className="mb-8 font-body">
            Please enter your table number to view the menu and place your order.
          </p>
          <form onSubmit={handleGoToTable} className="flex flex-col gap-4">
            <Input
              type="number"
              placeholder="Enter your table number"
              className="text-center text-lg h-12"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              min="1"
              required
            />
            <Button type="submit" size="lg" className="w-full text-lg font-bold">
              View Menu
            </Button>
          </form>
        </CardContent>
      </Card>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground z-10">
        <p>Powered by AI-driven recommendations</p>
      </footer>
    </main>
  );
}
