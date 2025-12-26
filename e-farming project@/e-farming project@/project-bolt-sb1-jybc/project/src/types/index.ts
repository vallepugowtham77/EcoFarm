export interface User {
  id: string;
  name: string;
  email: string;
  role: 'farmer' | 'buyer';
  location: string;
  phone?: string;
  address?: string;
  profileImage?: string;
}

export interface Product {
  id: string;
  title: string;
  cropType: string;
  quantity: number;
  unit: string;
  price: number;
  location: string;
  farmerId: string;
  farmerName: string;
  farmerContact: string;
  image: string;
  description: string;
  harvestDate: string;
}

export interface ShopProduct {
  id: string;
  name: string;
  category: 'fertilizers' | 'pesticides' | 'seeds' | 'equipment' | 'tools';
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  brand: string;
  availability: LocationAvailability[];
  specifications: Record<string, string>;
  ratings: {
    average: number;
    count: number;
  };
  reviews: Review[];
  sellerId: string;
  sellerName: string;
  tags: string[];
  featured: boolean;
}

export interface LocationAvailability {
  city: string;
  inStock: boolean;
  quantity: number;
  deliveryTime: string;
  localPrice?: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  productId: string;
  product: ShopProduct;
  quantity: number;
  selectedLocation: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  orderDate: string;
  estimatedDelivery: string;
  trackingNumber?: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  description: string;
  location: string;
  icon: string;
  windSpeed?: number;
  rainfall?: number;
  uvIndex?: number;
  visibility?: number;
}

export interface WeatherForecast {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  humidity: number;
  rainfall: number;
  windSpeed: number;
  description: string;
  icon: string;
}

export interface WeatherAlert {
  id: string;
  type: 'warning' | 'advisory' | 'watch';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  validUntil: string;
  recommendations: string[];
}
