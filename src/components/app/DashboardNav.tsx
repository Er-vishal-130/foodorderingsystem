"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarContent,
  SidebarMenuBadge
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { Home, ChefHat, ScrollText, BarChart3, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { ordersData } from "@/lib/data";
import { useEffect, useState } from "react";

export function DashboardNav() {
  const pathname = usePathname();
  const [newOrdersCount, setNewOrdersCount] = useState(0);

  useEffect(() => {
    // Calculate count on the client to avoid hydration mismatch
    const count = ordersData.filter(o => o.status === 'Order Received').length;
    setNewOrdersCount(count);
  }, []);

  const menuItems = [
    { href: "/dashboard/orders", label: "Orders", icon: LayoutGrid, badge: newOrdersCount > 0 ? newOrdersCount.toString() : undefined },
    { href: "/dashboard/menu", label: "Menu", icon: ScrollText },
    { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <Sidebar side="left" collapsible="icon" variant="sidebar">
      <SidebarHeader className="items-center justify-center text-center">
        <ChefHat className="w-10 h-10 text-primary" />
        <h2 className="font-headline text-2xl text-sidebar-foreground group-data-[collapsible=icon]:hidden">
          Scan N Order
        </h2>
        <SidebarTrigger className="group-data-[collapsible=icon]:hidden absolute right-2 top-3"/>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side:"right" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{ children: "Home", side:"right" }}>
                <Link href="/">
                    <Home />
                    <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
