export type MenuCategory = 
  | 'Tea & Coffee'
  | 'South Indian Tiffin'
  | 'Evening Snacks (Bajji & Bonda)'
  | 'Bakery & Puffs'
  | 'Egg & Non-Veg'
  | 'Traditional Sweets & Cakes'
  | 'Cold Beverages';

export type FoodType = 'Veg' | 'Non-Veg' | 'Egg';

export interface MenuItem {
  id: string | number;
  name: string;
  tamilName?: string;
  description: string;
  price: number; // in INR (₹)
  category: MenuCategory;
  foodType: FoodType; // 'Veg' | 'Non-Veg' | 'Egg'
  image: string;
  featured?: boolean;
  dietary?: string[];
  prepTime?: string;
  serving?: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ServiceItem {
  id: string | number;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  features: string[];
  image?: string;
}

export type GalleryCategory =
  | 'All'
  | 'Tea & Coffee'
  | 'Bajji & Bonda'
  | 'South Indian Tiffin'
  | 'Parotta & Savoury'
  | 'Bakery Items'
  | 'Egg Items'
  | 'Chicken Items'
  | 'Vegetarian Snacks'
  | 'Sweets & Desserts'
  | 'Cakes & Pastries'
  | 'Traditional Tamil Food'
  | 'Cafe Atmosphere'
  | 'Behind the Scenes';

export type DietaryType = 'Veg' | 'Non-Veg' | 'Egg' | 'Beverage';

export interface GalleryItem {
  id: string;
  title: string;
  tamilName?: string;
  category: GalleryCategory;
  description: string;
  foodType: DietaryType;
  image: string;
  aspectRatio?: 'tall' | 'wide' | 'square';
  featured?: boolean;
  combo?: string;
  tags?: string[];
  pairing?: string;
  prepDetails?: string;
}

export interface TestimonialItem {
  id: string | number;
  name: string;
  role?: string;
  rating: number;
  review: string;
  avatar?: string;
  date?: string;
  location?: string;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  inquiryType?: 'Table Reservation' | 'General' | 'Bakery & Snack Bulk Order' | 'Catering & Live Counters' | 'Feedback';
}

export interface SiteConfig {
  name: string;
  tagline: string;
  subTagline: string;
  heritageText: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  phone: string;
  email: string;
  whatsapp: {
    number: string;
    display: string;
    defaultMessage: string;
  };
  hours: {
    morningTiffin: string;
    bakeryAndSnacks: string;
    eveningTea: string;
    weekend: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    twitter: string;
  };
  mapsUrl: string;
  heroImage: string;
  storyImage: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  source?: 'database' | 'in-memory-fallback' | 'mock-client';
}

export type OrderType = 'DINE-IN' | 'TAKEAWAY';

export type OrderStatus = 
  | 'PENDING' 
  | 'CONFIRMED' 
  | 'PREPARING' 
  | 'READY' 
  | 'COMPLETED' 
  | 'CANCELLED';

export interface OrderItem {
  menuItemId: string | number;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
  image?: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email?: string;
  specialInstructions?: string;
}

export interface Order {
  id?: string;
  orderId: string;
  customerName: string;
  phone: string;
  email?: string;
  orderType: OrderType;
  tableNumber?: string;
  items: OrderItem[];
  subtotal: number;
  taxes: number;
  total: number;
  specialInstructions?: string;
  status: OrderStatus;
  qrVerificationUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  email?: string;
  orderType: OrderType;
  tableNumber?: string;
  specialInstructions?: string;
  items: {
    menuItemId: string | number;
    quantity: number;
  }[];
}

