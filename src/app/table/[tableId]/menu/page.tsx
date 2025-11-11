import { menuData } from "@/lib/data";
import { MenuItemCard } from "@/components/app/MenuItemCard";
import { AiRecommender } from "@/components/app/AiRecommender";
import { Salad, Beef, GlassWater, CakeSlice, Soup } from 'lucide-react';
import { Card } from "@/components/ui/card";

const categoryIcons: { [key: string]: React.ReactNode } = {
  'Starters': <Soup className="w-6 h-6" />,
  'Main Course': <Beef className="w-6 h-6" />,
  'Desserts': <CakeSlice className="w-6 h-6" />,
  'Drinks': <GlassWater className="w-6 h-6" />,
};

export default async function MenuPage({ params }: { params: { tableId: string } }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <AiRecommender />
      
      <div className="space-y-12 mt-8">
        {menuData.map((category) => (
          <section key={category.category} id={category.category.toLowerCase().replace(' ', '-')}>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 text-primary rounded-lg">
                {categoryIcons[category.category]}
              </div>
              <h2 className="font-headline text-3xl font-bold">{category.category}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
