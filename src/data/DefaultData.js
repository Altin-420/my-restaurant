export const defaultTables = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Table ${i + 1}`,
  orders: [],
}));

export const defaultMenu = [
  {
    id: 1,
    name: "Burger",
    price: 250,
  },
  {
    id: 2,
    name: "Pizza",
    price: 320,
  },
  {
    id: 3,
    name: "Pasta",
    price: 280,
  },
  {
    id: 4,
    name: "Coffee",
    price: 60,
  },
  {
    id: 5,
    name: "Coca Cola",
    price: 80,
  },
];