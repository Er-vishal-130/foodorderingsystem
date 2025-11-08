import { Header } from "@/components/app/Header";
import { CartProvider } from "@/lib/cart";

export default function TableLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { tableId: string };
}) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header tableId={params.tableId} />
        <main className="flex-1">{children}</main>
      </div>
    </CartProvider>
  );
}
