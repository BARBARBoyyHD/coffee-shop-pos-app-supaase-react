import { useEffect, useMemo, useState } from "react";
import { InventoryItem } from "./use-Inventory";

export function useInventorySearch(inventory: InventoryItem[]) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const filteredData = useMemo(() => {
    const search = debouncedSearch.toLowerCase();
    return inventory.filter((item) =>
      item.item_name.toLowerCase().includes(search)
    );
  }, [inventory, debouncedSearch]);

  return { searchTerm, setSearchTerm, filteredData };
}
