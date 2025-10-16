import { useMemo } from "react";
import { DollarSign, ShoppingBag, TrendingUp, Package } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { useGetOrders } from "@/hooks/use-Order";
import { useGetInventory } from "@/hooks/use-Inventory";

export default function Dashboard() {
  // ✅ Extract data properly from React Query hooks
  const { data: orders = [], isLoading: isLoadingOrders } = useGetOrders();
  const { data: inventory = [], isLoading: isLoadingInventory } = useGetInventory();

  const stats = useMemo(() => {
    const today = new Date().toDateString();

    const todayOrders = orders.filter(
      (order) => new Date(order.created_at).toDateString() === today
    );

    const totalSales = orders.reduce((sum, order) => sum + order.total_amount, 0);
    const todaySales = todayOrders.reduce((sum, order) => sum + order.total_amount, 0);
    const totalOrders = orders.length;
    const lowStockItems = inventory.filter((item) => item.quantity < 10).length;

    return {
      totalSales,
      todaySales,
      totalOrders,
      lowStockItems,
    };
  }, [orders, inventory]);

  return (
    <div className="min-h-screen bg-background mt-9">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your coffee shop</p>
        </div>

        {(isLoadingOrders || isLoadingInventory) ? (
          <p className="text-center text-muted-foreground">Loading dashboard...</p>
        ) : (
          <>
            {/* ======= Stats Cards ======= */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <p className="text-2xl font-bold">
                      Rp {stats.totalSales.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Today's Sales</p>
                    <p className="text-2xl font-bold">
                      Rp {stats.todaySales.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-success/10 rounded-lg">
                    <ShoppingBag className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold">{stats.totalOrders}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-danger/10 rounded-lg">
                    <Package className="h-6 w-6 text-danger" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Low Stock Items</p>
                    <p className="text-2xl font-bold">{stats.lowStockItems}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* ======= Recent Orders ======= */}
            <div className="mt-8">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
                {orders.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No orders yet
                  </p>
                ) : (
                  <div className="space-y-4">
                    {orders.slice(0, 5).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between border-b border-border pb-4 last:border-0"
                      >
                        <div>
                          <p className="font-medium">Order #{order.id.slice(0, 8)}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.cashier_id} •{" "}
                            {new Date(order.created_at).toLocaleString("id-ID")}
                          </p>
                        </div>
                        <p className="font-semibold text-primary">
                          Rp {order.total_amount.toLocaleString("id-ID")}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
