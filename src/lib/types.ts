import type { ImagePlaceholder } from './placeholder-images';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  image: ImagePlaceholder;
  customizations?: {
    title: string;
    options: string[];
  }[];
};

export type MenuCategory = {
  category: string;
  items: MenuItem[];
};

export type CartItem = {
  item: MenuItem;
  quantity: number;
  specialInstructions?: string;
};

export type Order = {
  id: string;
  tableId: number;
  items: CartItem[];
  total: number;
  status: 'Order Received' | 'Being Prepared' | 'Ready' | 'Served' | 'Paid';
  timestamp: Date;
};
