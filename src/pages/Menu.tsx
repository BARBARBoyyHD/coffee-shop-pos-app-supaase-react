import { Navbar } from "@/components/Navbar";
import { OrderSummary } from "@/components/OrderSummary";
import { useOrderContext } from "@/context/OrderContext";
import { useToast } from "@/hooks/use-toast";
import { useGetMenuList } from "@/hooks/use-Menu";
import { useMenuSearch } from "@/hooks/use-MenuSearch";
import { useCheckout } from "@/hooks/use-Checkout";
import { MenuList } from "@/components/menu/MenuList";

export default function Menu() {
  const { addToOrder } = useOrderContext();
  const { toast } = useToast();
  const { data: menuItems = [], isLoading, isError, error } = useGetMenuList();
  const { handleCheckout } = useCheckout();

  const { searchTerm, setSearchTerm, filteredData, categories } =
    useMenuSearch(menuItems);

  const handleAddToOrder = (item: any) => {
    addToOrder({
      id: crypto.randomUUID(),
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      subtotal: item.price,
    });
    toast({
      title: "Added to order",
      description: `${item.name} added to your order.`,
    });
  };

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading menu...</p>
      </div>
    );

  if (isError)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-destructive">Error: {error.message}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-background mt-9">
      <Navbar />
      <main className="flex-1 overflow-y-auto container mx-auto px-4 pb-40 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <MenuList
              categories={categories}
              filteredData={filteredData}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onAddToOrder={handleAddToOrder}
            />
          </div>

          <div className="lg:col-span-1">
            <div className="hidden lg:block sticky top-4 z-40">
              <OrderSummary onCheckout={handleCheckout} />
            </div>
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
              <OrderSummary onCheckout={handleCheckout} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
