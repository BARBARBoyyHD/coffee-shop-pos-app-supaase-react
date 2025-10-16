import { useState } from "react";
import { useGetMenu, useDeleteMenu, MenuItem } from "@/hooks/use-Menu";
import { MenuTable } from "@/components/menu/MenuTable";
import { MenuDialog } from "@/components/menu/MenuDialog";
import { MenuForm } from "@/components/menu/MenuForm";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/Navbar";

export default function MenuList() {
  const { data: menuItems = [], isLoading } = useGetMenu();
  const deleteMenu = useDeleteMenu();
  const { toast } = useToast();

  const [isDialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const handleDelete = async (id: string) => {
    try {
      await deleteMenu.mutateAsync(id);
      toast({
        title: "Menu deleted",
        description: "The menu item has been removed successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleEdit = (item: MenuItem) => {
    setEditItem(item);
    setDialogOpen(true);
  };

  const handleAdd = () => {
    setEditItem(null);
    setDialogOpen(true);
  };

  if (isLoading)
    return (
      <p className="p-6 text-center text-muted-foreground">
        Loading menu items...
      </p>
    );

  return (
    <div className="min-h-screen bg-background mt-8">
      <Navbar />

      <main className="container mx-auto px-4 py-10">
        {/* Header Section */}
        <section className="flex justify-between items-center mb-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Menu</h1>
            <p className="text-sm text-muted-foreground">
              Add, edit, or delete menu items for your café.
            </p>
          </div>
          <Button onClick={handleAdd} className="flex items-center gap-2">
            <Plus size={18} /> Add Menu
          </Button>
        </section>

        {/* Table Section */}
        <section>
          <MenuTable
            data={menuItems}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      {/* Add/Edit Dialog */}
      <MenuDialog
        open={isDialogOpen}
        setOpen={setDialogOpen}
        title={editItem ? "Edit Menu" : "Add Menu"}
      >
        <MenuForm initialData={editItem} onClose={() => setDialogOpen(false)} />
      </MenuDialog>
    </div>
  );
}
