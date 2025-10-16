import { Plus } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { MenuItem } from '@/hooks/use-Menu';

interface MenuCardProps {
  item: MenuItem;
  onAddToOrder: (item: MenuItem) => void;
}

export const MenuCard = ({ item, onAddToOrder }: MenuCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-medium transition-shadow">
      <div className="aspect-square overflow-hidden">
        <img
          src={item.image_url}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase">
            {item.category}
          </span>
        </div>
        <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            Rp {item.price.toLocaleString('id-ID')}
          </span>
          <Button
            size="sm"
            onClick={() => onAddToOrder(item)}
            className="gap-1"
          >
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
};
