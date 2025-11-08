import { menuData } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuItemCard } from "@/components/app/MenuItemCard";
import { AiRecommender } from "@/components/app/AiRecommender";
import { Salad, Beef, GlassWater, CakeSlice } from 'lucide-react';

const categoryIcons: { [key: string]: React.ReactNode } = {
  'Starters': <Salad className="w-4 h-4 mr-2" />,
  'Main Course': <Beef className="w-4 h-4 mr-2" />,
  'Desserts': <CakeSlice className="w-4 h-4 mr-2" />,
  'Drinks': <GlassWater className="w-4 h-4 mr-2" />,
};

export default async function MenuPage({ params }: { params: { tableId: string } }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <AiRecommender />
      
      <Tabs defaultValue={menuData[0].category} className="w-full mt-8">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          {menuData.map((category) => (
            <TabsTrigger key={category.category} value={category.category} className="flex items-center justify-center py-2">
              {categoryIcons[category.category]}
              {category.category}
            </TabsTrigger>
          ))}
        </TabsList>
        {menuData.map((category) => (
          <TabsContent key={category.category} value={category.category}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {category.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
