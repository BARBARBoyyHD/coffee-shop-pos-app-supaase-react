import { useEffect, useMemo, useState } from "react";
import { MenuItem } from "@/hooks/use-Menu";

export function useMenuSearch(menuItems: MenuItem[]) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const filteredData = useMemo(() => {
    const search = debouncedSearch.toLowerCase();
    return menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search) ||
        item.price.toString().includes(search)
    );
  }, [menuItems, debouncedSearch]);

  const categories = useMemo(
    () => Array.from(new Set(menuItems.map((item) => item.category))),
    [menuItems]
  );

  return { searchTerm, setSearchTerm, filteredData, categories };
}
