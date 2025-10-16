import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, CreditCard } from "lucide-react";
import { useGetOrders } from "@/hooks/use-Order";

export default function Orders() {
  const { data: orders = [], isLoading, isError, error } = useGetOrders();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const toggleOrderDetails = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <div className="min-h-screen bg-background mt-9">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Order History</h1>
          <p className="text-muted-foreground">View all completed orders</p>
        </div>

        {isLoading && (
          <Card className="p-12">
            <p className="text-center text-muted-foreground">
              Loading orders...
            </p>
          </Card>
        )}

        {isError && (
          <Card className="p-12">
            <p className="text-center text-destructive">
              Error: {error.message}
            </p>
          </Card>
        )}

        {!isLoading && orders.length === 0 && (
          <Card className="p-12">
            <p className="text-center text-muted-foreground">No orders yet</p>
          </Card>
        )}

        {!isLoading && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold">
                        Order #{order.id.slice(0, 8)}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Cashier:{" "}
                      {order.cashier_id.length > 8
                        ? order.cashier_id.slice(0, 8) + "..."
                        : order.cashier_id}
                    </p>
                    <div className="flex items-center gap-1 text-sm mt-1">
                      <CreditCard className="h-4 w-4 text-muted-foreground" />
                      <span className="capitalize">{order.payment}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-xl font-bold text-primary">
                      Rp {order.total_amount.toLocaleString("id-ID")}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleOrderDetails(order.id)}
                    >
                      {expandedOrderId === order.id ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </div>

                {expandedOrderId === order.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <h4 className="font-medium mb-3">Order Items</h4>
                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div
                          key={item.menu_item_id}
                          className="flex items-center justify-between text-sm"
                        >
                          <div>
                            <span className="font-medium">{item.name}</span>
                            <span className="text-muted-foreground">
                              {" "}
                              × {item.quantity}
                            </span>
                          </div>
                          <span className="font-medium">
                            Rp {item.subtotal.toLocaleString("id-ID")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
