'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/use-auth';
import { LogOut, UtensilsCrossed } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import { menuData } from '@/lib/data';
import { MenuItemCard } from '@/components/app/MenuItemCard';

export default function Home() {
  const [tableNumber, setTableNumber] = useState('');
  const router = useRouter();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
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
      <div className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
        <div className="w-full max-w-4xl space-y-8">
          <Skeleton className="h-48 w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  const featuredItems = [menuData[1].items[1], menuData[0].items[0], menuData[2].items[2]];

  return (
    <div className="min-h-screen bg-background">
      <header className="py-4 px-8 flex justify-between items-center border-b">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-6 h-6 text-primary" />
          <h1 className="font-headline text-2xl font-bold">Scan N Order</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            Welcome, {user.displayName || user.email}
          </span>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
        </div>
      </header>

      <main className="p-4 sm:p-8">
        {/* Hero Section */}
        <section className="relative rounded-lg overflow-hidden mb-12 shadow-lg">
          <div className="aspect-video md:aspect-[16/6] w-full">
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxyZXN0YXVyYW50fGVufDB8fHx8MTc2MzA3NzQzMHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Restaurant Interior"
              layout="fill"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
            <h2 className="font-headline text-4xl sm:text-6xl text-white font-bold mb-4">Your Seamless Dining Experience</h2>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl">
              Ready to order? Enter your table number below to get started.
            </p>
          </div>
        </section>
        
        {/* Table Number Entry */}
        <section id="order" className="mb-12">
            <Card className="max-w-xl mx-auto shadow-xl border-2 border-primary/20">
                <CardHeader>
                    <CardTitle className='font-headline text-3xl text-center'>Start Your Order</CardTitle>
                    <CardDescription className='text-center'>Enter your table number to view the menu.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleGoToTable} className="flex flex-col sm:flex-row gap-4">
                        <Input
                        type="number"
                        placeholder="Enter your table number"
                        className="text-center sm:text-left text-lg h-12 flex-grow"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        min="1"
                        required
                        />
                        <Button type="submit" size="lg" className="w-full sm:w-auto text-lg font-bold">
                        View Menu
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </section>

        {/* Featured Items Section */}
        <section className="mb-12">
          <h3 className="font-headline text-3xl mb-6 text-center">Chef's Specials</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredItems.map(item => (
                <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>Powered by Scan N Order</p>
      </footer>
    </div>
  );
}
