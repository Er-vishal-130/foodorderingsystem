import type { MenuCategory, Order } from './types';

export const menuData: MenuCategory[] = [
  {
    category: 'Starters',
    items: [
      { id: '1', name: 'Bruschetta', description: 'Toasted bread with tomatoes, garlic, and basil.', price: 8.99, imageUrl: 'https://images.unsplash.com/photo-1572695157360-1153aaad020b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxicnVzY2hldHRhJTIwdG9tYXRvfGVufDB8fHx8MTc2MjUwNzg5NHww&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '2', name: 'Crispy Calamari', description: 'Lightly fried calamari with a side of marinara sauce.', price: 12.50, imageUrl: 'https://images.unsplash.com/photo-1682264895449-f75b342cbab6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmcmllZCUyMGNhbGFtYXJpfGVufDB8fHx8MTc2MjU5MDE3N3ww&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '3', name: 'Spinach Dip', description: 'Creamy spinach and artichoke dip served with warm pita.', price: 10.00, imageUrl: 'https://images.unsplash.com/photo-1628243957042-a6d564370f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxzcGluYWNoJTIwZGlwfGVufDB8fHx8MTc2MjYxMjQ3MHww&ixlib=rb-4.1.0&q=80&w=1080' },
    ]
  },
  {
    category: 'Main Course',
    items: [
      { id: '4', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella, tomatoes, and basil.', price: 15.99, imageUrl: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MHx8fHwxNzYyNTIzODg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '5', name: 'Chicken Alfredo', description: 'Fettuccine in a creamy parmesan sauce with grilled chicken.', price: 18.00, imageUrl: 'https://images.unsplash.com/photo-1748012199657-3f34292cdf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjaGlja2VuJTIwYWxmcmVkb3xlbnwwfHx8fDE3NjI2MTI0NzB8MA&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '6', name: 'Grilled Salmon', description: 'Salmon fillet with roasted asparagus and lemon butter.', price: 24.50, imageUrl: 'https://images.unsplash.com/photo-1611599537845-1c7aca0091c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxncmlsbGVkJTIwc2FsbW9ufGVufDB8fHx8MTc2MjUzNDEyNXww&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '7', name: 'Veggie Burger', description: 'A hearty plant-based patty with all the fixings.', price: 14.00, imageUrl: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx2ZWdnaWUlMjBidXJnZXJ8ZW58MHx8fHwxNzYyNjAxNTA2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    ]
  },
  {
    category: 'Desserts',
    items: [
      { id: '8', name: 'Tiramisu', description: 'A coffee-flavored Italian classic.', price: 9.00, imageUrl: 'https://images.unsplash.com/photo-1761275710704-ec6a97c0141f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMHNsaWNlfGVufDB8fHx8MTc2MjUwNzU1N3ww&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '9', name: 'New York Cheesecake', description: 'Rich and dense cheesecake with a berry coulis.', price: 9.50, imageUrl: 'https://images.unsplash.com/photo-1716579866950-54abe7d4286f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjaGVlc2VjYWtlJTIwc2xpY2V8ZW58MHx8fHwxNzYyNTMyNDU1fDA&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '10', name: 'Chocolate Lava Cake', description: 'Warm, molten chocolate cake with vanilla ice cream.', price: 10.00, imageUrl: 'https://images.unsplash.com/photo-1641424795072-a108a63c4b1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8bGF2YSUyMGNha2V8ZW58MHx8fHwxNzYyNTI3ODI1fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    ]
  },
  {
    category: 'Drinks',
    items: [
      { id: '11', name: 'Iced Tea', description: 'Freshly brewed and chilled.', price: 3.50, imageUrl: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpY2VkJTIwdGVhfGVufDB8fHx8MTc2MjYwMzI0N3ww&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '12', name: 'Fresh Lemonade', description: 'Sweet and tart, made in-house.', price: 4.00, imageUrl: 'https://images.unsplash.com/photo-1585777786465-6718cdebf904?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxsZW1vbmFkZSUyMGdsYXNzfGVufDB8fHx8MTc2MjUzMjM3MHww&ixlib=rb-4.1.0&q=80&w=1080' },
      { id: '13', name: 'Espresso', description: 'A single, strong shot of coffee.', price: 3.00, imageUrl: 'https://images.unsplash.com/photo-1645119743894-ad8b7c3fc252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxlc3ByZXNzbyUyMHNob3R8ZW58MHx8fHwxNzYyNTIyMDQxfDA&ixlib=rb-4.1.0&q=80&w=1080' },
    ]
  },
];

export const ordersData: Order[] = [
  { id: 'ORD-001', tableId: 3, items: [{ item: menuData[1].items[1], quantity: 1 }, { item: menuData[0].items[0], quantity: 1 }], total: 26.99, status: 'Being Prepared', timestamp: new Date('2024-07-28T12:30:00Z') },
  { id: 'ORD-002', tableId: 5, items: [{ item: menuData[1].items[0], quantity: 2 }], total: 31.98, status: 'Ready', timestamp: new Date('2024-07-28T12:33:00Z') },
  { id: 'ORD-003', tableId: 2, items: [{ item: menuData[3].items[1], quantity: 2 }, { item: menuData[2].items[2], quantity: 1 }], total: 18.00, status: 'Order Received', timestamp: new Date('2024-07-28T12:34:00Z') },
  { id: 'ORD-004', tableId: 8, items: [{ item: menuData[1].items[2], quantity: 1 }], total: 24.50, status: 'Served', timestamp: new Date('2024-07-28T12:20:00Z') },
];


export const analyticsData = {
  popularItems: [
    { name: 'Margherita Pizza', count: 120 },
    { name: 'Chicken Alfredo', count: 98 },
    { name: 'Grilled Salmon', count: 75 },
    { name: 'Crispy Calamari', count: 64 },
    { name: 'Tiramisu', count: 55 },
  ]
};
