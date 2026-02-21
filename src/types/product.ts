export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sold: number;
  sku: string;
  emoji: string; // placeholder for real images
};

export const PRODUCTS: Product[] = [
  {
    id: "P001",
    name: "Running Shoes",
    category: "Footwear",
    price: 89,
    stock: 42,
    sold: 120,
    sku: "FSH-001",
    emoji: "👟",
  },
  {
    id: "P002",
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 45,
    stock: 18,
    sold: 95,
    sku: "ELC-002",
    emoji: "🎧",
  },
  {
    id: "P003",
    name: "Yoga Mat",
    category: "Fitness",
    price: 30,
    stock: 5,
    sold: 80,
    sku: "FIT-003",
    emoji: "🧘",
  },
  {
    id: "P004",
    name: "Water Bottle",
    category: "Fitness",
    price: 22,
    stock: 67,
    sold: 60,
    sku: "FIT-004",
    emoji: "🍶",
  },
  {
    id: "P005",
    name: "Backpack",
    category: "Accessories",
    price: 65,
    stock: 0,
    sold: 60,
    sku: "ACC-005",
    emoji: "🎒",
  },
  {
    id: "P006",
    name: "Desk Lamp",
    category: "Electronics",
    price: 38,
    stock: 23,
    sold: 44,
    sku: "ELC-006",
    emoji: "💡",
  },
  {
    id: "P007",
    name: "Notebook Set",
    category: "Stationery",
    price: 14,
    stock: 88,
    sold: 130,
    sku: "STN-007",
    emoji: "📓",
  },
  {
    id: "P008",
    name: "Sunglasses",
    category: "Accessories",
    price: 55,
    stock: 3,
    sold: 37,
    sku: "ACC-008",
    emoji: "🕶️",
  },
];

export const CATEGORIES = [
  "All",
  "Footwear",
  "Electronics",
  "Fitness",
  "Accessories",
  "Stationery",
];
