import { useState, useMemo, useEffect } from "react";
import { MenuItem } from "@/hooks/use-Menu";
import { MenuActionButtons } from "./MenuActionButtons";
import { Input } from "@/components/ui/input";

interface Props {
  data: MenuItem[];
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
}

export function MenuTable({ data, onEdit, onDelete }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

    useEffect(()=>{
        const handler = setTimeout(()=>{
            setDebouncedSearch(searchTerm)
        },300)
        return () => clearTimeout(handler)
    },[searchTerm])

  const filteredData = useMemo(() => {
    return data.slice(0,20).filter((item) => {
      const term = debouncedSearch.toLowerCase();
      return (
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.price.toString().includes(term)
      );
    });
  }, [data, debouncedSearch]);

  return (
    <div className="space-y-4">
      {/* Search input */}
      <div className="flex justify-end">
        <Input
          placeholder="Search by name, category, or price..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {/* Table wrapper with horizontal scroll */}
      <div className="border rounded-xl overflow-x-auto">
        <table className="w-full border-collapse min-w-[800px]">
          <thead className="bg-muted/40">
            <tr>
              <th className="px-4 py-2 text-left">Image</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-right">Price</th>
              <th className="px-4 py-2 text-center">Available</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id} className="border-t hover:bg-muted/10">
                  <td className="px-4 py-2">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2">{item.category}</td>
                  <td className="px-4 py-2 text-right">
                    Rp {item.price.toLocaleString()}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {item.is_available ? "✅" : "❌"}
                  </td>
                  <td className="px-4 py-2 text-center">
                    <MenuActionButtons
                      item={item}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-4 text-muted-foreground"
                >
                  No menu items found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
