import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardNav } from "@/components/app/DashboardNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="bg-sidebar">
        <DashboardNav />
        <main className="min-h-screen bg-background">{children}</main>
      </div>
    </SidebarProvider>
  );
}
