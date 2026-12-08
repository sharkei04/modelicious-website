export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  is_available: number;
  image_url: string;
  allergens: string;
}

export interface Topping {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  is_available: number;
  image_url: string;
}
