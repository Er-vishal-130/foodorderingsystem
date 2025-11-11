

"use client";

import { menuData as initialMenuData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency, cn } from '@/lib/utils';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { MenuItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MenuManagementPage() {
  const [menuData, setMenuData] = useState(initialMenuData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const openDialog = (item: MenuItem | null = null) => {
    setEditingItem(item);
    setSelectedImageId(item?.imageId || PlaceHolderImages[0].id);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setEditingItem(null);
    setSelectedImageId(null);
    setIsDialogOpen(false);
  };

  const handleSaveItem = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedImageId) {
      // In a real app, show a toast or error message
      console.error("No image selected");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const selectedImage = PlaceHolderImages.find(p => p.id === selectedImageId);
    
    if (!selectedImage) {
      console.error("Invalid image selected");
      return;
    }

    const newItemData: Partial<MenuItem> = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      image: selectedImage,
      imageId: selectedImage.id,
    };
    
    const categoryName = formData.get('category') as string;

    if (editingItem) {
      // Update existing item
      const updatedMenu = menuData.map(cat => ({
        ...cat,
        items: cat.items.map(item => (item.id === editingItem.id ? { ...item, ...newItemData } : item)),
      }));
      setMenuData(updatedMenu);
    } else {
      // Add new item
      const newItem: MenuItem = {
        id: `new-${Date.now()}`,
        ...newItemData,
      } as MenuItem;

      const categoryIndex = menuData.findIndex(cat => cat.category === categoryName);
      const newMenu = [...menuData];
      if (categoryIndex > -1) {
        newMenu[categoryIndex].items.push(newItem);
      } else {
        // Create new category if it doesn't exist
        newMenu.push({ category: categoryName, items: [newItem] });
      }
      setMenuData(newMenu);
    }
    closeDialog();
  };
  
  const handleDeleteItem = () => {
    if (!itemToDelete) return;
    const updatedMenu = menuData.map(cat => ({
      ...cat,
      items: cat.items.filter(item => item.id !== itemToDelete.id),
    })).filter(cat => cat.items.length > 0);
    setMenuData(updatedMenu);
    setItemToDelete(null);
  };


  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-headline text-3xl">Menu Management</h1>
        <Button onClick={() => openDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Item
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Menu Items</CardTitle>
          <CardDescription>Add, edit, or remove items from your restaurant's menu.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {menuData.flatMap((category) =>
                category.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Image
                        src={item.image.imageUrl}
                        alt={item.name}
                        width={64}
                        height={48}
                        className="rounded-md object-cover"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{category.category}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                    <TableCell className="flex gap-2 justify-end">
                      <Button variant="ghost" size="icon" onClick={() => openDialog(item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => setItemToDelete(item)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog for Add/Edit Item */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Item' : 'Add New Item'}</DialogTitle>
            <DialogDescription>
              Fill in the details for the menu item below.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveItem} className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Item Name</Label>
                <Input id="name" name="name" defaultValue={editingItem?.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" defaultValue={editingItem?.description} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input id="price" name="price" type="number" step="0.01" defaultValue={editingItem?.price} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" name="category" defaultValue={editingItem ? menuData.find(c => c.items.some(i => i.id === editingItem.id))?.category : ''} required />
                </div>
              </div>
            </div>
            <div className="space-y-2">
                <Label>Item Image</Label>
                <ScrollArea className="h-72 border rounded-md">
                  <div className="grid grid-cols-3 gap-2 p-2">
                    {PlaceHolderImages.map(img => (
                        <button
                          type="button"
                          key={img.id}
                          className={cn(
                            "relative aspect-video rounded-md overflow-hidden ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            selectedImageId === img.id && "ring-2 ring-primary"
                          )}
                          onClick={() => setSelectedImageId(img.id)}
                        >
                          <Image src={img.imageUrl} alt={img.description} fill className="object-cover" />
                           <div className={cn("absolute inset-0 bg-black/50 transition-opacity", selectedImageId === img.id ? "opacity-0" : "opacity-100 hover:opacity-50" )} />
                        </button>
                    ))}
                  </div>
                </ScrollArea>
            </div>
            <DialogFooter className="md:col-span-2">
              <DialogClose asChild>
                <Button type="button" variant="secondary" onClick={closeDialog}>Cancel</Button>
              </DialogClose>
              <Button type="submit">Save Item</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Dialog for Delete Confirmation */}
      <Dialog open={!!itemToDelete} onOpenChange={() => setItemToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This will permanently delete the item "{itemToDelete?.name}" from the menu. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setItemToDelete(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteItem}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
