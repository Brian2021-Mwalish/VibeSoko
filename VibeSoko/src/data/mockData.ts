export interface Business {
  id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  phone: string;
  whatsapp: string;
  mapLink: string;
  image: string;
  logo: string;
  featured: boolean;
  products: Product[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  available: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "restaurants", name: "Restaurants", icon: "🍽️", count: 45 },
  { id: "electronics", name: "Electronics", icon: "📱", count: 32 },
  { id: "fashion", name: "Fashion & Boutiques", icon: "👗", count: 58 },
  { id: "beauty", name: "Beauty & Salon", icon: "💇", count: 41 },
  { id: "hardware", name: "Hardware", icon: "🔧", count: 27 },
  { id: "groceries", name: "Groceries", icon: "🛒", count: 63 },
];

export const locations = [
  "All Areas",
  "Langas",
  "Huruma",
  "Kimumu",
  "Pioneer",
  "Annex",
  "Kapseret",
  "Elgon View",
];

export const businesses: Business[] = [
  {
    id: "1",
    name: "Mama Njeri's Kitchen",
    description: "Authentic Kenyan cuisine made with love. Fresh ugali, nyama choma, and traditional dishes prepared daily with locally sourced ingredients.",
    category: "restaurants",
    location: "Langas",
    phone: "+254712345678",
    whatsapp: "254712345678",
    mapLink: "https://maps.google.com/?q=0.5143,35.2698",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600",
    logo: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=100",
    featured: true,
    products: [
      { id: "p1", name: "Nyama Choma Platter", description: "Grilled meat with ugali and kachumbari", price: 800, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400", available: true },
      { id: "p2", name: "Ugali & Sukuma Wiki", description: "Traditional maize meal with collard greens", price: 250, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400", available: true },
      { id: "p3", name: "Pilau Special", description: "Spiced rice with beef and salad", price: 450, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400", available: true },
    ],
  },
  {
    id: "2",
    name: "TechHub Electronics",
    description: "Your one-stop shop for phones, laptops, accessories, and repairs. Genuine products at affordable prices with warranty.",
    category: "electronics",
    location: "Pioneer",
    phone: "+254723456789",
    whatsapp: "254723456789",
    mapLink: "https://maps.google.com/?q=0.5200,35.2750",
    image: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=600",
    logo: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=100",
    featured: true,
    products: [
      { id: "p4", name: "Samsung Galaxy A15", description: "128GB, Dual SIM, Brand new", price: 18500, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400", available: true },
      { id: "p5", name: "Laptop Bag", description: "15.6 inch waterproof laptop bag", price: 2500, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", available: true },
      { id: "p6", name: "Wireless Earbuds", description: "Bluetooth 5.0 with charging case", price: 1200, image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400", available: false },
    ],
  },
  {
    id: "3",
    name: "Glamour Beauty Parlour",
    description: "Premium beauty services including hair styling, manicure, pedicure, facials, and bridal makeup. Walk-ins welcome!",
    category: "beauty",
    location: "Annex",
    phone: "+254734567890",
    whatsapp: "254734567890",
    mapLink: "https://maps.google.com/?q=0.5180,35.2720",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600",
    logo: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=100",
    featured: false,
    products: [
      { id: "p7", name: "Hair Braiding", description: "All styles including box braids, cornrows", price: 1500, image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400", available: true },
      { id: "p8", name: "Full Facial Treatment", description: "Deep cleanse, exfoliation, and moisturizing", price: 2000, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400", available: true },
    ],
  },
  {
    id: "4",
    name: "Eldoret Fashion House",
    description: "Trendy and affordable fashion for men, women, and children. New arrivals every week from Nairobi and international suppliers.",
    category: "fashion",
    location: "Huruma",
    phone: "+254745678901",
    whatsapp: "254745678901",
    mapLink: "https://maps.google.com/?q=0.5160,35.2680",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
    logo: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=100",
    featured: true,
    products: [
      { id: "p9", name: "Men's Polo Shirt", description: "Cotton polo, various colors", price: 1200, image: "https://images.unsplash.com/photo-1625910513413-5fc49e7e8e25?w=400", available: true },
      { id: "p10", name: "Ladies Maxi Dress", description: "Floral print, all sizes", price: 2500, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", available: true },
      { id: "p11", name: "Kids School Uniform Set", description: "Complete set with shirt and trousers/skirt", price: 1800, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400", available: true },
    ],
  },
  {
    id: "5",
    name: "Kimumu Hardware",
    description: "Building materials, tools, plumbing and electrical supplies. We deliver within Eldoret town for orders above Ksh 5,000.",
    category: "hardware",
    location: "Kimumu",
    phone: "+254756789012",
    whatsapp: "254756789012",
    mapLink: "https://maps.google.com/?q=0.5250,35.2800",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
    logo: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=100",
    featured: false,
    products: [
      { id: "p12", name: "Cement (50kg bag)", description: "Bamburi Portland Cement", price: 750, image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400", available: true },
      { id: "p13", name: "Paint (20L bucket)", description: "Crown matt emulsion, all colors", price: 3500, image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400", available: true },
    ],
  },
  {
    id: "6",
    name: "Fresh Mart Groceries",
    description: "Fresh fruits, vegetables, and household supplies delivered to your doorstep. Quality products at wholesale prices.",
    category: "groceries",
    location: "Elgon View",
    phone: "+254767890123",
    whatsapp: "254767890123",
    mapLink: "https://maps.google.com/?q=0.5120,35.2650",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600",
    logo: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=100",
    featured: true,
    products: [
      { id: "p14", name: "Fruits Basket", description: "Assorted fresh fruits, 5kg", price: 500, image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400", available: true },
      { id: "p15", name: "Vegetables Pack", description: "Mixed veggies for the week", price: 350, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400", available: true },
      { id: "p16", name: "Cooking Oil (5L)", description: "Golden Fry vegetable cooking oil", price: 1200, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400", available: true },
    ],
  },
];
