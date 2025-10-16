// src/hooks/use-Menu.ts
import { supabase } from "@/config/supabaseClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { uploadImage } from "@/services/menuImage";
// ✅ Menu item type
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
  category: string;
  is_available?: boolean;
  created_at: string;
}

// ✅ Upload image to Supabase storage (bucket: menu_image)

// ===========================
// 🔹 useGetMenu
// ===========================
export function useGetMenu() {
  return useQuery<MenuItem[]>({
    queryKey: ["menu_items"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select(
          "id, name, price, image_url, category, is_available, created_at"
        )

      if (error) throw error;

      return data as MenuItem[];
    },
  });
}

export function useGetMenuList() {
  return useQuery<MenuItem[]>({
    queryKey: ["menu_items"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select(
          "id, name, price, image_url, category, is_available, created_at"
        )
        .eq("is_available", true);

      if (error) throw error;

      return data as MenuItem[];
    },
  });
}

// ===========================
// 🔹 useGetSingleMenu
// ===========================
export function useGetSingleMenu(id: string | undefined) {
  return useQuery<MenuItem | null>({
    queryKey: ["menu_item", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("menu_items")
        .select(
          "id, name, price, image_url, category, is_available, created_at"
        )
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as MenuItem;
    },
    enabled: !!id,
  });
}

// ===========================
// 🔹 useAddMenu
// ===========================
export function useAddMenu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newItem: {
      name: string;
      price: number;
      category: string;
      image_url: string;
      is_available?: boolean;
    }) => {
      const { error } = await supabase.from("menu_items").insert([newItem]);
      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "Menu added",
        description: "New menu item added successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["menu_items"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error adding menu",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

// ===========================
// 🔹 useUpdateMenu
// ===========================
export function useUpdateMenu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<Omit<MenuItem, "id" | "created_at">>;
    }) => {
      const { error } = await supabase
        .from("menu_items")
        .update(updates)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "Menu updated",
        description: "Menu item updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["menu_items"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error updating menu",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

// ===========================
// 🔹 useDeleteMenu
// ===========================
export function useDeleteMenu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("menu_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "Menu deleted",
        description: "Menu item removed successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["menu_items"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error deleting menu",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
