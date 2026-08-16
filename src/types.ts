export interface Product {
  id: string;
  name: string;
  subtitle: string;
  volume: string;
  price: number;
  originalPrice?: number;
  tag?: string;
  description: string;
  features: string[];
  heatLevel: number;
  inStock: boolean;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FoodPairing {
  id: string;
  name: string;
  tagline: string;
  description: string;
  heatProfile: string;
  image: string;
  chefTip: string;
}

export interface Ingredient {
  id: string;
  name: string;
  role: string;
  origin: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  verified: boolean;
  favoriteDish: string;
}
