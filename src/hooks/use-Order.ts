import { supabase } from "@/config/supabaseClient";
import { useQuery } from "@tanstack/react-query";

interface OrderItem {
  menu_item_id: string;
  name: string;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  total_amount: number;
  cashier_id: string;
  payment: string;
  created_at: string;
  items: OrderItem[];
}

export function useGetOrders() {
  return useQuery<Order[], Error>({
    queryKey: ["coffee_pos_orders"],
    queryFn: async () => {
      // 1️⃣ Fetch all orders
      const { data: ordersData, error: ordersError } = await supabase
        .from("orders")
        .select("id, total_amount, cashier_id, payment, created_at")
        .order("created_at", { ascending: false });

      if (ordersError) throw new Error(ordersError.message);
      if (!ordersData || ordersData.length === 0) return [];

      // 2️⃣ Fetch all order_details for these orders
      const orderIds = ordersData.map((o: any) => o.id);
      const { data: detailsData, error: detailsError } = await supabase
        .from("order_details")
        .select("id, order_id, menu_item_id, quantity, subtotal")
        .in("order_id", orderIds);

      if (detailsError) throw new Error(detailsError.message);

      // 3️⃣ Fetch all menu_items referenced in order_details
      const menuIds = detailsData.map((d: any) => d.menu_item_id);
      const { data: menuData, error: menuError } = await supabase
        .from("menu_items")
        .select("id, name")
        .in("id", menuIds);

      if (menuError) throw new Error(menuError.message);

      // 4️⃣ Combine them
      const menuMap = new Map(menuData.map((m: any) => [m.id, m.name]));

      return ordersData.map((order: any) => ({
        id: order.id,
        total_amount: order.total_amount,
        cashier_id: order.cashier_id,
        payment: order.payment,
        created_at: order.created_at,
        items:
          detailsData
            .filter((d: any) => d.order_id === order.id)
            .map((d: any) => ({
              menu_item_id: d.menu_item_id,
              name: menuMap.get(d.menu_item_id) ?? "Unknown",
              quantity: d.quantity,
              subtotal: d.subtotal,
            })) ?? [],
      }));
    },
  });
}
