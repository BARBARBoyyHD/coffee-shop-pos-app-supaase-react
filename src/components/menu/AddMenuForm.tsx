import { useState } from "react";
import { useAddMenu } from "@/hooks/use-Menu";
import { uploadImage } from "@/services/menuImage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AddMenuForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const addMenu = useAddMenu();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let image_url = "";

      // ✅ 1. Upload the image first
      if (imageFile) {
        image_url = await uploadImage(imageFile, "menu_image");
      }

      // ✅ 2. Call your mutation to insert into Supabase
      await addMenu.mutateAsync({
        name,
        price: Number(price),
        category,
        image_url,
      });

      // ✅ 3. Reset form
      setName("");
      setPrice("");
      setCategory("");
      setImageFile(null);
    } catch (error: any) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="text"
        placeholder="Menu name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.valueAsNumber || "")}
      />
      <Input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <Input
        type="file"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
      />

      <Button type="submit" disabled={addMenu.isPending}>
        {addMenu.isPending ? "Adding..." : "Add Menu"}
      </Button>
    </form>
  );
}
