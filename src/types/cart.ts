export interface CartItemTopping {
  id: number;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  productId: number;
  productName: string;
  basePrice: number;
  quantity: number;
  toppingIds: number[];
  toppings: CartItemTopping[];
  notes: string;
  imageUrl: string;
}
