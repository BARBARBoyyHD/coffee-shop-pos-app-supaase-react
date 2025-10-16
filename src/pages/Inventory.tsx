import { AddItemDialog } from "@/components/Inventory/AddItemDialog";
import { EditItemDialog } from "@/components/Inventory/EditItemDialog";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useDeleteInventory, useGetInventory } from "@/hooks/use-Inventory";
import { useState } from "react";
import { useMenuSearch } from "@/hooks/use-MenuSearch";
import { Input } from "@/components/ui/input";
import { useInventorySearch } from "@/hooks/use-InventorySearch";

export default function Inventory() {
  const { data: inventory = [], isLoading } = useGetInventory();
  const searchTerms = useInventorySearch(inventory);
  const deleteMutation = useDeleteInventory();
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id, {
      onSuccess: () =>
        toast({ title: "Item deleted", description: "Item removed" }),
      onError: (err) =>
        toast({
          title: "Error deleting item",
          description: err.message,
          variant: "destructive",
        }),
    });
  };

  return (
    <div className="min-h-screen bg-background mt-9">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between mb-8">
          <div className="w-full ">
            <h1 className="text-3xl font-bold">Inventory</h1>
            <p className="text-muted-foreground">Manage your stock items</p>
            <div className="flex mt-2">
              <Input
                placeholder="Search by name ..."
                value={searchTerms.searchTerm}
                onChange={(e) => searchTerms.setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </div>
          <div className="items-center flex mt-2 sm:mt-0 justify-end sm:flex">
            <AddItemDialog
              open={isAddDialogOpen}
              setOpen={setIsAddDialogOpen}
            />
          </div>
        </div>

        {isLoading ? (
          <p className="text-center text-muted-foreground">Loading...</p>
        ) : searchTerms.filteredData.length === 0 ? (
          <Card className="p-12 text-center text-muted-foreground">
            No inventory items yet. Add your first item.
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchTerms.filteredData.map((item) => (
              <Card key={item.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.item_name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Updated:{" "}
                      {new Date(item.created_at).toLocaleDateString("id-ID")}
                    </p>
                  </div>
                  {item.quantity < 10 && (
                    <AlertCircle className="h-5 w-5 text-danger" />
                  )}
                </div>

                <div className="mb-4">
                  <p className="text-3xl font-bold">{item.quantity}</p>
                  {item.quantity < 10 && (
                    <p className="text-sm text-danger mt-1">Low stock!</p>
                  )}
                </div>

                <div className="flex gap-2">
                  <EditItemDialog item={item} />
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    disabled={deleteMutation.isPending}
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    {deleteMutation.isPending ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
