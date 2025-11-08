"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, Circle, Cookie, Flame, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";

const statuses = [
  { name: 'Order Received', icon: <ShoppingCart />, duration: 2000 },
  { name: 'Being Prepared', icon: <Flame />, duration: 5000 },
  { name: 'Ready', icon: <Cookie />, duration: 3000 },
  { name: 'Served', icon: <CheckCircle2 />, duration: 0 },
];

export function OrderStatusTracker({ onComplete }: { onComplete: () => React.ReactNode }) {
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    if (currentStatusIndex < statuses.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatusIndex(currentStatusIndex + 1);
      }, statuses[currentStatusIndex].duration);
      return () => clearTimeout(timer);
    }
  }, [currentStatusIndex]);

  const isCompleted = currentStatusIndex === statuses.length - 1;

  return (
    <div className="relative">
      {statuses.map((status, index) => (
        <div key={status.name} className="flex items-start gap-4 relative">
          <div className="flex flex-col items-center">
            <div className={cn("rounded-full h-10 w-10 flex items-center justify-center transition-colors", 
                index <= currentStatusIndex ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
            )}>
              {status.icon}
            </div>
            {index < statuses.length - 1 && (
              <div className="w-0.5 h-12 mt-1 bg-border" />
            )}
          </div>
          <div className="pt-2">
            <p className={cn("font-semibold transition-colors",
                index <= currentStatusIndex ? 'text-foreground' : 'text-muted-foreground'
            )}>{status.name}</p>
            {index === currentStatusIndex && !isCompleted && (
                <p className="text-sm text-muted-foreground animate-pulse">Updating...</p>
            )}
            {index < currentStatusIndex && (
                 <p className="text-sm text-primary">Completed</p>
            )}
          </div>
        </div>
      ))}
      {isCompleted && <div className="mt-4">{onComplete()}</div>}
    </div>
  );
}
