import { MenuItem } from "@/hooks/use-Menu";
import { Button } from "@/components/ui/button";
import { Pencil, Trash } from "lucide-react";

interface Props {
  item: MenuItem;
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
}

export function MenuActionButtons({ item, onEdit, onDelete }: Props) {
  return (
    <div className="flex justify-center gap-2">
      <Button variant="outline" size="icon" onClick={() => onEdit(item)}>
        <Pencil size={16} />
      </Button>
      <Button
        variant="destructive"
        size="icon"
        onClick={() => onDelete(item.id)}
      >
        <Trash size={16} />
      </Button>
    </div>
  );
}
