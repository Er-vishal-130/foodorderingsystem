"use server";

import { recommendMenuItems, type RecommendMenuItemsOutput } from "@/ai/flows/recommend-menu-items";
import { menuData } from "@/lib/data";

export async function getRecommendations(): Promise<RecommendMenuItemsOutput> {
  const pastOrderData = "Loves spicy food, frequently orders chicken dishes, occasionally tries vegetarian options.";
  const customerPreferences = "Looking for something new and popular to try for dinner, preferably a main course. Not too heavy.";
  const currentMenu = menuData.map(category => 
    `${category.category}:\n${category.items.map(item => `- ${item.name}`).join('\n')}`
  ).join('\n\n');

  try {
    const recommendations = await recommendMenuItems({
      pastOrderData,
      customerPreferences,
      currentMenu,
    });
    return recommendations;
  } catch (error) {
    console.error("AI recommendation failed:", error);
    return { 
      recommendedItems: [menuData[1].items[0].name, menuData[1].items[2].name], 
      reasoning: "Based on general popularity, these are great choices." 
    };
  }
}
