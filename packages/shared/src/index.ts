// Furniture related types
export interface Furniture {
  id: string;
  name: string;
  description: string;
  price: number;
  category: FurnitureCategory;
  images: string[];
  dimensions: Dimensions;
  material: string;
  color: string;
  inStock: boolean;
  stockQuantity: number;
  brand: string;
  rating: number;
  reviews: Review[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
  unit: 'cm' | 'inch';
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export enum FurnitureCategory {
  SOFA = 'sofa',
  CHAIR = 'chair',
  TABLE = 'table',
  BED = 'bed',
  WARDROBE = 'wardrobe',
  BOOKSHELF = 'bookshelf',
  DESK = 'desk',
  CABINET = 'cabinet',
  LIGHTING = 'lighting',
  DECOR = 'decor'
}

// User related types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: Address;
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Cart and Order types
export interface CartItem {
  furnitureId: string;
  quantity: number;
  selectedColor?: string;
}

export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  furnitureId: string;
  furnitureName: string;
  quantity: number;
  price: number;
  selectedColor?: string;
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Filter and search types
export interface FurnitureFilters {
  category?: FurnitureCategory;
  minPrice?: number;
  maxPrice?: number;
  material?: string;
  color?: string;
  inStock?: boolean;
  brand?: string;
  minRating?: number;
}

export interface SearchParams {
  query?: string;
  filters?: FurnitureFilters;
  sortBy?: 'price' | 'rating' | 'name' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
