export type Language = 'en' | 'de' | 'ar';

export interface MultilingualText {
  en: string;
  de: string;
  ar: string;
}

export interface MultilingualList {
  en: string[];
  de: string[];
  ar: string[];
}

export interface Product {
  id: string;
  sku: string;
  name: MultilingualText;
  tagline: MultilingualText;
  category: 'kit' | 'hair' | 'sun' | 'body' | 'deodorant';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  imageGallery: string[];
  stock: number;
  isBestseller: boolean;
  size: string;
  ingredients: MultilingualText;
  ingredientsList: MultilingualList;
  usage: MultilingualText;
  benefits: MultilingualList;
  description: MultilingualText;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  date: string;
  paymentMethod: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  description: MultilingualText;
  isActive: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  skinType: MultilingualText;
  text: MultilingualText;
  verified: boolean;
}

export interface NewsletterSubscriber {
  email: string;
  date: string;
}
