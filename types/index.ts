export interface Product {
  id: string;
  name: string;
  gender: "women" | "men";
  subcategory: string;
  price: number;
  priceLabel: string;
  image: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  priceLabel: string;
  quantity: number;
}

export interface OrderFormData {
  name: string;
  phone: string;
  address: string;
  notes: string;
  items: OrderItem[];
}
