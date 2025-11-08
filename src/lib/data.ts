import type { MenuCategory, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  if (!img) throw new Error(`Image with id ${id} not found`);
  return img;
};

export const menuData: MenuCategory[] = [
  {
    category: 'Starters',
    items: [
      { id: '1', name: 'Bruschetta', description: 'Toasted bread with tomatoes, garlic, and basil.', price: 8.99, imageId: 'starter-1', image: getImage('starter-1') },
      { id: '2', name: 'Crispy Calamari', description: 'Lightly fried calamari with a side of marinara sauce.', price: 12.50, imageId: 'starter-2', image: getImage('starter-2') },
      { id: '3', name: 'Spinach Dip', description: 'Creamy spinach and artichoke dip served with warm pita.', price: 10.00, imageId: 'starter-3', image: getImage('starter-3') },
    ]
  },
  {
    category: 'Main Course',
    items: [
      { id: '4', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella, tomatoes, and basil.', price: 15.99, imageId: 'main-1', image: getImage('main-1') },
      { id: '5', name: 'Chicken Alfredo', description: 'Fettuccine in a creamy parmesan sauce with grilled chicken.', price: 18.00, imageId: 'main-2', image: getImage('main-2') },
      { id: '6', name: 'Grilled Salmon', description: 'Salmon fillet with roasted asparagus and lemon butter.', price: 24.50, imageId: 'main-3', image: getImage('main-3') },
      { id: '7', name: 'Veggie Burger', description: 'A hearty plant-based patty with all the fixings.', price: 14.00, imageId: 'main-4', image: getImage('main-4') },
    ]
  },
  {
    category: 'Desserts',
    items: [
      { id: '8', name: 'Tiramisu', description: 'A coffee-flavored Italian classic.', price: 9.00, imageId: 'dessert-1', image: getImage('dessert-1') },
      { id: '9', name: 'New York Cheesecake', description: 'Rich and dense cheesecake with a berry coulis.', price: 9.50, imageId: 'dessert-2', image: getImage('dessert-2') },
      { id: '10', name: 'Chocolate Lava Cake', description: 'Warm, molten chocolate cake with vanilla ice cream.', price: 10.00, imageId: 'dessert-3', image: getImage('dessert-3') },
    ]
  },
  {
    category: 'Drinks',
    items: [
      { id: '11', name: 'Iced Tea', description: 'Freshly brewed and chilled.', price: 3.50, imageId: 'drink-1', image: getImage('drink-1') },
      { id: '12', name: 'Fresh Lemonade', description: 'Sweet and tart, made in-house.', price: 4.00, imageId: 'drink-2', image: getImage('drink-2') },
      { id: '13', name: 'Espresso', description: 'A single, strong shot of coffee.', price: 3.00, imageId: 'drink-3', image: getImage('drink-3') },
    ]
  },
];

export const ordersData: Order[] = [
  { id: 'ORD-001', tableId: 3, items: [{ item: menuData[1].items[1], quantity: 1 }, { item: menuData[0].items[0], quantity: 1 }], total: 26.99, status: 'Being Prepared', timestamp: new Date(Date.now() - 5 * 60000) },
  { id: 'ORD-002', tableId: 5, items: [{ item: menuData[1].items[0], quantity: 2 }], total: 31.98, status: 'Ready', timestamp: new Date(Date.now() - 2 * 60000) },
  { id: 'ORD-003', tableId: 2, items: [{ item: menuData[3].items[1], quantity: 2 }, { item: menuData[2].items[2], quantity: 1 }], total: 18.00, status: 'Order Received', timestamp: new Date(Date.now() - 1 * 60000) },
  { id: 'ORD-004', tableId: 8, items: [{ item: menuData[1].items[2], quantity: 1 }], total: 24.50, status: 'Served', timestamp: new Date(Date.now() - 15 * 60000) },
];


export const analyticsData = {
  sales: [
    { name: 'Mon', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Tue', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Wed', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Thu', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Fri', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Sat', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Sun', total: Math.floor(Math.random() * 5000) + 1000 },
  ],
  popularItems: [
    { name: 'Margherita Pizza', count: 120 },
    { name: 'Chicken Alfredo', count: 98 },
    { name: 'Grilled Salmon', count: 75 },
    { name: 'Crispy Calamari', count: 64 },
    { name: 'Tiramisu', count: 55 },
  ]
};
