"use client";

import { useEffect, useState } from "react";
import { getRecommendations } from "@/app/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import type { RecommendMenuItemsOutput } from "@/ai/flows/recommend-menu-items";
import { menuData } from "@/lib/data";
import { MenuItemCard } from "./MenuItemCard";
import { Sparkles } from "lucide-react";

export function AiRecommender() {
  const [recommendation, setRecommendation] = useState<RecommendMenuItemsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        const result = await getRecommendations();
        setRecommendation(result);
      } catch (error) {
        console.error("Failed to fetch recommendations:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, []);

  const recommendedMenuItems = menuData
    .flatMap(category => category.items)
    .filter(item => recommendation?.recommendedItems.includes(item.name));
  
  if (loading) {
    return <RecommendationSkeleton />;
  }

  if (!recommendation || recommendedMenuItems.length === 0) {
    return null;
  }

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Sparkles className="text-primary"/>
            Recommended For You
        </CardTitle>
        <CardDescription>{recommendation.reasoning}</CardDescription>
      </CardHeader>
      <CardContent>
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {recommendedMenuItems.map((item) => (
              <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
                <MenuItemCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </CardContent>
    </Card>
  );
}

function RecommendationSkeleton() {
    return (
        <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-1/2 mt-1" />
            </CardHeader>
            <CardContent>
                <div className="flex gap-6">
                    <div className="w-full md:w-1/2 lg:w-1/3 space-y-2">
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-10 w-1/2" />
                    </div>
                     <div className="w-full md:w-1/2 lg:w-1/3 space-y-2 hidden md:block">
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-10 w-1/2" />
                    </div>
                     <div className="w-full md:w-1/2 lg:w-1/3 space-y-2 hidden lg:block">
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-10 w-1/2" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
