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
      <div className="relative min-h-screen">
        <DashboardNav />
        <main className="ml-0 transition-all duration-300 ease-in-out md:ml-[3rem] group-data-[state=expanded]:md:ml-[16rem]">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
