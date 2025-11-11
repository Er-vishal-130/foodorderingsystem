import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { DashboardNav } from "@/components/app/DashboardNav";
import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <DashboardNav />
        <main className="ml-0 transition-all duration-300 ease-in-out md:ml-12 group-data-[state=expanded]:md:ml-64">
            {children}
        </main>
    </SidebarProvider>
  );
}
