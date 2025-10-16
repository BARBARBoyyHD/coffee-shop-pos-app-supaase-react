import { supabase } from "@/config/supabaseClient";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCurrentUser } from "./use-CurrentUser";

export interface InventoryItem {
  id?: string;
  item_name?: string;
  cashier_id?: string;
  quantity?: number;
  created_at?: string;
}

/* ===========================
   🔹 GET ALL INVENTORY
=========================== */
export function useGetInventory() {
  return useQuery<InventoryItem[]>({
    queryKey: ["coffee_pos_inventory"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inventory")
        .select("id, item_name, quantity, cashier_id, created_at")

      if (error) throw error;
      return data ?? [];
    },
  });
}

/* ===========================
   🔹 GET SINGLE INVENTORY ITEM
=========================== */
export function useGetSingleInventory(id: string) {
  return useQuery<InventoryItem>({
    queryKey: ["coffee_pos_inventory", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inventory")
        .select("id, item_name, quantity, cashier_id, created_at")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!id, // only run if id exists
  });
}

/* ===========================
   🔹 ADD INVENTORY ITEM
=========================== */
export function useAddInventory() {
  const queryClient = useQueryClient();
  const  user  = useCurrentUser();

  return useMutation({
    mutationFn: async (newItem: Omit<InventoryItem, "created_at">) => {
      const { data, error } = await supabase
        .from("inventory")
        .insert({
          ...newItem,
          cashier_id: user?.id ?? newItem.cashier_id,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coffee_pos_inventory"] });
    },
  });
}

/* ===========================
   🔹 UPDATE INVENTORY ITEM
=========================== */
export function useUpdateInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<InventoryItem>;
    }) => {
      const { data, error } = await supabase
        .from("inventory")
        .update({
          ...updates,
          created_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coffee_pos_inventory"] });
    },
  });
}

/* ===========================
   🔹 DELETE INVENTORY ITEM
=========================== */
export function useDeleteInventory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("inventory").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coffee_pos_inventory"] });
    },
  });
}
