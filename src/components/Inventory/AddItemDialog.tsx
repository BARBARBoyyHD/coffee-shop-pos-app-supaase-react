// components/Inventory/AddItemDialog.tsx
import { useState } from "react";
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
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAddInventory } from "@/hooks/use-Inventory";
import type { InventoryItem } from "@/hooks/use-Inventory";

interface AddItemDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function AddItemDialog({ open, setOpen }: AddItemDialogProps) {
  const { toast } = useToast();
  const addMutation = useAddInventory();
  const [formData, setFormData] = useState<InventoryItem>({
    item_name: "",
    quantity: 0,
  });

  const handleAdd = () => {
    if (!formData.item_name || formData.quantity < 0) {
      toast({
        title: "Invalid input",
        description: "Please fill all fields correctly",
        variant: "destructive",
      });
      return;
    }

    addMutation.mutate(formData, {
      onSuccess: () => {
        setFormData({ item_name: "", quantity: 0 });
        setOpen(false);
        toast({
          title: "Item added",
          description: "Inventory item has been added successfully",
        });
      },
      onError: (err) => {
        toast({
          title: "Error adding item",
          description: err.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Item
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Item</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="item_name">Item Name</Label>
            <Input
              id="item_name"
              value={formData.item_name}
              onChange={(e) =>
                setFormData({ ...formData, item_name: e.target.value })
              }
              placeholder="e.g., Coffee Beans (kg)"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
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
            onClick={handleAdd}
            disabled={addMutation.isPending}
            className="w-full"
          >
            {addMutation.isPending ? "Adding..." : "Add Item"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
