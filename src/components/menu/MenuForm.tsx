import { useState } from "react";
import { useAddMenu, useUpdateMenu, MenuItem } from "@/hooks/use-Menu";
import { uploadImage } from "@/services/menuImage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch"; // ✅ make sure you have this from shadcn/ui

interface Props {
  initialData?: MenuItem | null;
  onClose: () => void;
}

export function MenuForm({ initialData, onClose }: Props) {
  const [name, setName] = useState(initialData?.name || "");
  const [price, setPrice] = useState<number | "">(initialData?.price || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAvailable, setIsAvailable] = useState(initialData?.is_available ?? true);

  const addMenu = useAddMenu();
  const updateMenu = useUpdateMenu();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let image_url = initialData?.image_url || "";

    // ✅ Upload new image if selected
    if (imageFile) {
      image_url = await uploadImage(imageFile, "menu_image");
    }

    const payload = {
      name,
      price: Number(price),
      category,
      image_url,
      // ✅ Only include is_available if editing existing item
      ...(initialData && { is_available: isAvailable }),
    };

    if (initialData) {
      await updateMenu.mutateAsync({ id: initialData.id, updates: payload });
    } else {
      await addMenu.mutateAsync(payload);
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter menu name"
          required
        />
      </div>

      <div>
        <Label>Price</Label>
        <Input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.valueAsNumber || "")}
          placeholder="Enter price"
          required
        />
      </div>

      <div>
        <Label>Category</Label>
        <Input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Enter category"
          required
        />
      </div>

      <div>
        <Label>Image</Label>
        <Input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
        />
      </div>

      {/* ✅ Show availability toggle only in edit mode */}
      {initialData && (
        <div className="flex items-center justify-between">
          <Label>Available</Label>
          <Switch
            checked={isAvailable}
            onCheckedChange={setIsAvailable}
          />
        </div>
      )}

      <Button type="submit" className="w-full">
        {initialData ? "Update Menu" : "Add Menu"}
      </Button>
    </form>
  );
}
