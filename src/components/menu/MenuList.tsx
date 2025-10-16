import { Input } from "@/components/ui/input";
import { MenuCard } from "@/components/MenuCard";
import { MenuItem } from "@/hooks/use-Menu";

interface MenuListProps {
  categories: string[];
  filteredData: MenuItem[];
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  onAddToOrder: (item: MenuItem) => void;
}

export function MenuList({
  categories,
  filteredData,
  searchTerm,
  setSearchTerm,
  onAddToOrder,
}: MenuListProps) {
  return (
    <div>
      <div className="mb-4">
        <h1 className="text-3xl font-bold">Menu</h1>
        <p className="text-muted-foreground">Select items to create an order</p>
        <div className="flex mt-2">
          <Input
            placeholder="Search by name, category, or price..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
      </div>

      <div className="mb-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredData
            .slice(0, 10)
            .map((item) => (
              <MenuCard key={item.id} item={item} onAddToOrder={onAddToOrder} />
            ))}
        </div>
      </div>
    </div>
  );
}
