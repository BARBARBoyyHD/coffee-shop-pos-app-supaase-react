import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useOrderContext } from "@/context/OrderContext";
import { supabase } from "@/config/supabaseClient";
import { useMutation } from "@tanstack/react-query";

export function useCheckout() {
  const { user } = useAuth();
  const { currentOrder, clearOrder } = useOrderContext();
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (payment:string) => {
      if (!user) throw new Error("Login required");

      const total_amount = currentOrder.reduce((sum, i) => sum + i.subtotal, 0);

      // 1️⃣ Insert into orders table
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            total_amount,
            payment,
            cashier_id: user.id,
           
          },
        ])
        .select()
        .single();

      if (orderError) throw orderError;

      // 2️⃣ Insert order details
      const details = currentOrder.map((i) => ({
        order_id: order.id,
        menu_item_id: i.menuItemId,
        quantity: i.quantity,
        subtotal: i.subtotal,
      }));

      const { error: detailsError } = await supabase
        .from("order_details")
        .insert(details);

      if (detailsError) throw detailsError;

      return order;
    },
    onSuccess: () => {
      clearOrder();
      toast({
        title: "Order completed",
        description: "Order has been saved successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    handleCheckout: mutation.mutate,
    isLoading: mutation.isPending,
  };
}
