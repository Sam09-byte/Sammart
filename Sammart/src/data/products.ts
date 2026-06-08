import type { Product } from "@/context/CartContext";

export const CATEGORIES = [
  { id: "all",    label: "All Items",      emoji: "🛒", bg: "#FFF3E8" },
  { id: "veg",    label: "Vegetables",     emoji: "🥦", bg: "#E8F5EE" },
  { id: "fruit",  label: "Fruits",         emoji: "🍎", bg: "#FFF0E8" },
  { id: "dairy",  label: "Dairy",          emoji: "🥛", bg: "#FFF8E1" },
  { id: "snack",  label: "Snacks",         emoji: "🍿", bg: "#F3E8FF" },
  { id: "bev",    label: "Beverages",      emoji: "☕", bg: "#E8F0FF" },
  { id: "clean",  label: "Cleaning",       emoji: "🧹", bg: "#E8FFFA" },
  { id: "care",   label: "Personal Care",  emoji: "🧴", bg: "#FFE8F8" },
  { id: "bread",  label: "Bread & Bakery", emoji: "🍞", bg: "#F5F0E8" },
  { id: "rice",   label: "Rice & Atta",    emoji: "🍚", bg: "#F0F5E8" },
  { id: "frozen", label: "Frozen Food",    emoji: "❄️", bg: "#E8F5FF" },
];

// AI-generated local images (in /public/images/products/) for fresh produce
// Unsplash CDN images for packaged/branded products (load fine in browser)
const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop&auto=format&q=80`;

export const PRODUCTS: Product[] = [
  // ── VEGETABLES (local AI-generated) ──
  { id: 1,  cat: "veg",   brand: "Farm Fresh",    name: "Fresh Tomatoes",        weight: "500 g",  emoji: "🍅", price: 25,  mrp: 35,  stock: true,  image: "/images/products/tomatoes.png"   },
  { id: 2,  cat: "veg",   brand: "Organic India", name: "Spinach (Palak)",       weight: "250 g",  emoji: "🥬", price: 18,  mrp: 25,  stock: true,  image: "/images/products/spinach.png"    },
  { id: 3,  cat: "veg",   brand: "Farm Fresh",    name: "Onions",               weight: "1 kg",   emoji: "🧅", price: 35,  mrp: 45,  stock: true,  image: "/images/products/onions.png"     },
  { id: 4,  cat: "veg",   brand: "Green Farm",    name: "Potatoes",             weight: "1 kg",   emoji: "🥔", price: 28,  mrp: 35,  stock: true,  image: "/images/products/potatoes.png"   },
  { id: 5,  cat: "veg",   brand: "Organic India", name: "Green Peas",           weight: "250 g",  emoji: "🟢", price: 30,  mrp: 40,  stock: true,  image: "/images/products/green-peas.png" },
  { id: 6,  cat: "veg",   brand: "Farm Fresh",    name: "Cauliflower",          weight: "1 pc",   emoji: "🥦", price: 45,  mrp: 60,  stock: true,  image: "/images/products/cauliflower.png"},
  { id: 7,  cat: "veg",   brand: "Green Farm",    name: "Carrots",              weight: "500 g",  emoji: "🥕", price: 22,  mrp: 30,  stock: true,  image: "/images/products/carrots.png"    },

  // ── FRUITS (local AI-generated + Unsplash for grapes/watermelon) ──
  { id: 8,  cat: "fruit", brand: "Fresh Fruit",   name: "Bananas",              weight: "12 pcs", emoji: "🍌", price: 45,  mrp: 60,  stock: true,  image: "/images/products/bananas.png"    },
  { id: 9,  cat: "fruit", brand: "Himachal",      name: "Shimla Apples",        weight: "1 kg",   emoji: "🍎", price: 120, mrp: 160, stock: true,  image: "/images/products/apples.png"     },
  { id: 10, cat: "fruit", brand: "Ratnagiri",     name: "Alphonso Mangoes",     weight: "1 kg",   emoji: "🥭", price: 180, mrp: 250, stock: true,  image: "/images/products/mangoes.png"    },
  { id: 11, cat: "fruit", brand: "Fresh Picks",   name: "Green Grapes",         weight: "500 g",  emoji: "🍇", price: 65,  mrp: 90,  stock: false, image: u("1537640538966-79f369143f8f")    },
  { id: 12, cat: "fruit", brand: "Fresh Fruit",   name: "Watermelon",           weight: "2–3 kg", emoji: "🍉", price: 89,  mrp: 120, stock: true,  image: u("1563114773-84221bd62daa")       },

  // ── DAIRY ──
  { id: 13, cat: "dairy", brand: "Amul",          name: "Full Cream Milk",      weight: "1 L",    emoji: "🥛", price: 62,  mrp: 65,  stock: true,  image: u("1550583724-b2692b85b150")       },
  { id: 14, cat: "dairy", brand: "Mother Dairy",  name: "Curd (Dahi)",          weight: "500 g",  emoji: "🥛", price: 35,  mrp: 40,  stock: true,  image: u("1488477181946-6428a0291777")    },
  { id: 15, cat: "dairy", brand: "Amul",          name: "Salted Butter",        weight: "100 g",  emoji: "🧈", price: 55,  mrp: 60,  stock: true,  image: u("1589985270826-4b7bb135bc9d")    },
  { id: 16, cat: "dairy", brand: "Amul",          name: "Processed Cheese",     weight: "200 g",  emoji: "🧀", price: 95,  mrp: 110, stock: true,  image: u("1552767059-ce182ead6c1b")       },
  { id: 17, cat: "dairy", brand: "Amul",          name: "Paneer",               weight: "200 g",  emoji: "🟨", price: 75,  mrp: 90,  stock: true,  image: ""                                },

  // ── SNACKS ──
  { id: 18, cat: "snack", brand: "Haldirams",     name: "Aloo Bhujia",          weight: "400 g",  emoji: "🥜", price: 80,  mrp: 100, stock: true,  image: ""                                },
  { id: 19, cat: "snack", brand: "Parle",         name: "Parle-G Biscuits",     weight: "800 g",  emoji: "🍪", price: 42,  mrp: 50,  stock: true,  image: ""                                },
  { id: 20, cat: "snack", brand: "ITC",           name: "Maggi Noodles (4 pk)", weight: "4×70 g", emoji: "🍜", price: 58,  mrp: 72,  stock: true,  image: u("1569718212165-3a8278d5f624")    },
  { id: 21, cat: "snack", brand: "PepsiCo",       name: "Lay's Classic Salted", weight: "78 g",   emoji: "🥔", price: 30,  mrp: 35,  stock: true,  image: u("1566478989037-eec170784d0b")    },
  { id: 22, cat: "snack", brand: "Haldirams",     name: "Moong Dal Namkeen",    weight: "300 g",  emoji: "🟡", price: 65,  mrp: 80,  stock: true,  image: ""                                },

  // ── BEVERAGES ──
  { id: 23, cat: "bev",   brand: "Tata",          name: "Tata Tea Premium",     weight: "250 g",  emoji: "☕", price: 88,  mrp: 105, stock: true,  image: u("1544787219-7f47ccb76574")       },
  { id: 24, cat: "bev",   brand: "Nescafe",       name: "Nescafe Classic",      weight: "50 g",   emoji: "☕", price: 115, mrp: 135, stock: true,  image: u("1559056199-641a0ac8b55e")       },
  { id: 25, cat: "bev",   brand: "Real",          name: "Mixed Fruit Juice",    weight: "1 L",    emoji: "🧃", price: 95,  mrp: 120, stock: true,  image: u("1622597467836-f3285f2131b8")    },
  { id: 26, cat: "bev",   brand: "Tropicana",     name: "Orange Juice",         weight: "1 L",    emoji: "🍊", price: 110, mrp: 145, stock: true,  image: u("1621506289937-a8e4df240d0b")    },

  // ── CLEANING ──
  { id: 27, cat: "clean", brand: "Ariel",         name: "Matic Detergent",      weight: "1 kg",   emoji: "🫧", price: 195, mrp: 225, stock: true,  image: ""                                },
  { id: 28, cat: "clean", brand: "Harpic",        name: "Toilet Cleaner",       weight: "500 ml", emoji: "🚿", price: 78,  mrp: 95,  stock: true,  image: ""                                },
  { id: 29, cat: "clean", brand: "Vim",           name: "Dishwash Liquid",      weight: "750 ml", emoji: "🍽️", price: 85,  mrp: 100, stock: true,  image: ""                                },

  // ── PERSONAL CARE ──
  { id: 30, cat: "care",  brand: "Dove",          name: "Dove Soap (3 pk)",     weight: "75 g×3", emoji: "🛁", price: 95,  mrp: 120, stock: true,  image: u("1591843612791-1e69c84eb617")    },
  { id: 31, cat: "care",  brand: "H&S",           name: "Anti-Dandruff Shampoo",weight: "340 ml", emoji: "🧴", price: 245, mrp: 299, stock: true,  image: u("1556228578-8c89e6adf883")       },

  // ── BREAD & BAKERY ──
  { id: 32, cat: "bread", brand: "Britannia",     name: "Whole Wheat Bread",    weight: "400 g",  emoji: "🍞", price: 42,  mrp: 50,  stock: true,  image: u("1509440159596-0249088772ff")    },
  { id: 33, cat: "bread", brand: "Modern",        name: "Pav Buns",             weight: "6 pcs",  emoji: "🍔", price: 30,  mrp: 35,  stock: true,  image: u("1549931319-a545dcf3bc7c")       },

  // ── RICE & ATTA ──
  { id: 34, cat: "rice",  brand: "Aashirvaad",    name: "Whole Wheat Atta",     weight: "5 kg",   emoji: "🌾", price: 240, mrp: 280, stock: true,  image: u("1574323347407-f5e1ad6d020b")    },
  { id: 35, cat: "rice",  brand: "India Gate",    name: "Basmati Rice",         weight: "5 kg",   emoji: "🍚", price: 350, mrp: 420, stock: true,  image: u("1586201375761-83865001e31c")    },
];
