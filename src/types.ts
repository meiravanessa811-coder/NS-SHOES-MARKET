export type AppMode = 'buyer' | 'seller' | 'dev';

export type ProductCategory = 
  | 'Tênis Esportivos'
  | 'Sapatos Sociais'
  | 'Sandálias & Saltos'
  | 'Botas & Coturnos'
  | 'Atacado Nova Serrana'
  | 'Supermercado'
  | 'Eletrônicos & Tech'
  | 'Moda & Acessórios'
  | 'Vídeos & Lives';

export interface WholesaleTier {
  minQuantity: number;
  pricePerUnit: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar: string;
  rating: number; // 1 to 5
  comment: string;
  images?: string[];
  date: string;
  sizePurchased?: string | number;
  colorPurchased?: string;
  verifiedPurchase: boolean;
  sellerReply?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  totalSales: number;
  category: ProductCategory;
  factoryName: string;
  sellerName: string;
  sellerAvatar?: string;
  sellerLocation: string; // e.g. "Nova Serrana - MG (Polo Calçadista)"
  sellerRating: number;
  sellerVerified: boolean;
  isManufacturer: boolean; // Direct from factory
  isWholesaleAvailable: boolean;
  wholesaleTiers?: WholesaleTier[];
  sizes: (number | string)[];
  colors: string[];
  images: string[];
  videoUrl?: string; // Short demo video URL
  shippingCost: number;
  shippingDays: number;
  stock: number;
  featured?: boolean;
  flashDeal?: boolean;
  flashDealEndTime?: string;
  tags?: string[];
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: number | string;
  selectedColor: string;
  quantity: number;
  selectedForCheckout: boolean;
  unitPrice: number; // calculated based on wholesale vs retail quantity
}

export interface Coupon {
  code: string;
  description: string;
  discountType: 'percent' | 'fixed' | 'free_shipping';
  value: number; // percentage (e.g. 15 for 15%) or fixed amount in BRL
  minOrderValue: number;
  validUntil: string;
  isPopular?: boolean;
}

export type OrderStatus = 
  | 'payment_confirmed' 
  | 'in_preparation' 
  | 'shipped' 
  | 'in_transit' 
  | 'out_for_delivery' 
  | 'delivered'
  | 'cancelled';

export interface OrderStatusHistory {
  status: OrderStatus;
  statusLabel: string;
  date: string;
  description: string;
  completed: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  coinsUsed: number;
  coinsDiscount: number;
  shippingAmount: number;
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  shippingMethod: string;
  paymentMethod: 'pix' | 'card' | 'boleto' | 'coins';
  paymentDetails?: {
    pixQrCode?: string;
    pixCopyKey?: string;
    boletoBarcode?: string;
    cardLast4?: string;
  };
  status: OrderStatus;
  trackingCode: string;
  estimatedDeliveryDate: string;
  createdAt: string;
  updatedAt: string;
  history: OrderStatusHistory[];
  reviewed: boolean;
  sellerName: string;
}

export interface ChatMessage {
  id: string;
  sender: 'buyer' | 'seller';
  text: string;
  timestamp: string;
  productId?: string;
  productTitle?: string;
  productImage?: string;
  productPrice?: number;
}

export interface ChatConversation {
  id: string;
  sellerName: string;
  sellerAvatar: string;
  factoryName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface LiveStream {
  id: string;
  sellerName: string;
  factoryName: string;
  sellerAvatar: string;
  title: string;
  description: string;
  viewerCount: number;
  streamUrl: string;
  videoThumbnail: string;
  isLive: boolean;
  pinnedProduct: Product;
  likes: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  coins: number;
  cpf: string;
  addresses: {
    id: string;
    fullName: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    isDefault: boolean;
  }[];
  favoriteProductIds: string[];
  claimCheckinToday: boolean;
}

export interface DevLog {
  id: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  details?: string;
}
