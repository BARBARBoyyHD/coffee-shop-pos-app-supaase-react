// components/Inventory/EditItemDialog.tsx
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUpdateInventory } from "@/hooks/use-Inventory";
import type { InventoryItem } from "@/hooks/use-Inventory";

interface EditItemDialogProps {
  item: InventoryItem;
}

export function EditItemDialog({ item }: EditItemDialogProps) {
  const { toast } = useToast();
  const updateMutation = useUpdateInventory();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    item_name: item.item_name,
    quantity: item.quantity,
  });

  useEffect(() => {
    setFormData({ item_name: item.item_name, quantity: item.quantity });
  }, [item]);

  const handleUpdate = () => {
    if (!formData.item_name || formData.quantity < 0) {
      toast({
        title: "Invalid input",
        description: "Please fill all fields correctly",
        variant: "destructive",
      });
      return;
    }

    updateMutation.mutate(
      { id: item.id, updates: formData },
      {
        onSuccess: () => {
          setOpen(false);
          toast({
            title: "Item updated",
            description: "Inventory item has been updated successfully",
          });
        },
        onError: (err) => {
          toast({
            title: "Error updating item",
            description: err.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2"
          onClick={() => setOpen(true)}
        >
          <Edit className="h-4 w-4" /> Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Item</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="edit_item_name">Item Name</Label>
            <Input
              id="edit_item_name"
              value={formData.item_name}
              onChange={(e) =>
                setFormData({ ...formData, item_name: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit_quantity">Quantity</Label>
            <Input
              id="edit_quantity"
              type="number"
              min="0"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  quantity: parseInt(e.target.value) || 0,
                })
              }
            />
          </div>
          <Button
            onClick={handleUpdate}
            disabled={updateMutation.isPending}
            className="w-full"
          >
            {updateMutation.isPending ? "Updating..." : "Update Item"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
