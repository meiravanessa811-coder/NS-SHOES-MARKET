import { Product, Coupon, LiveStream, ChatConversation, UserProfile, Order, Review } from '../types';

// Asset Images generated
export const GENERATED_BANNER = '/src/assets/images/banner_nova_serrana_shoes_1786401309381.jpg';
export const GENERATED_SNEAKER = '/src/assets/images/sneaker_sprint_pro_1786401319944.jpg';
export const GENERATED_BOOT = '/src/assets/images/leather_boot_coturno_1786401329171.jpg';

// Sample demo products export for optional dev mode reloading
export const SAMPLE_DEMO_PRODUCTS: Product[] = [
  {
    id: 'prod-ns-001',
    title: 'Tênis Sprint Pro Nova Serrana - Leveza & Amortecimento Esportivo',
    description: 'Desenvolvido diretamente nos polos industriais de Nova Serrana - MG. Cabedal em malha knit respirável, solado em EVA expandido com absorção de impacto, palmilha de memória e design anatômico ideal para corridas, caminhadas e academia.',
    price: 119.90,
    originalPrice: 199.90,
    discountPercent: 40,
    rating: 4.9,
    reviewCount: 382,
    totalSales: 2450,
    category: 'Tênis Esportivos',
    factoryName: 'Fábrica Calçados Sprint NS',
    sellerName: 'Calçados Sprint NS Oficial',
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    sellerLocation: 'Nova Serrana - MG (Bairro São Geraldo)',
    sellerRating: 4.95,
    sellerVerified: true,
    isManufacturer: true,
    isWholesaleAvailable: true,
    wholesaleTiers: [
      { minQuantity: 1, pricePerUnit: 119.90 },
      { minQuantity: 6, pricePerUnit: 89.90 },
      { minQuantity: 12, pricePerUnit: 74.90 }
    ],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    colors: ['Preto/Verde Limão', 'Branco/Cinza', 'Azul Marinho', 'All Black'],
    images: [
      GENERATED_SNEAKER,
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80'
    ],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    shippingCost: 0,
    shippingDays: 3,
    stock: 150,
    featured: true,
    flashDeal: true,
    flashDealEndTime: '2026-08-11T23:59:59Z',
    tags: ['Nova Serrana', 'Direto da Fábrica', 'Esportivo', 'Atacado e Varejo']
  },
  {
    id: 'prod-ns-002',
    title: 'Bota Coturno Couro Legítimo Polo Nova Serrana - Solado Tratorado Anti-Impacto',
    description: 'Coturno reforçado fabricado em Nova Serrana MG. Couro bovino selecionado, forro térmico acolchoado, costuras duplas seladas e solado de borracha vulcanizada de alta durabilidade.',
    price: 189.90,
    originalPrice: 289.90,
    discountPercent: 34,
    rating: 4.8,
    reviewCount: 219,
    totalSales: 1180,
    category: 'Botas & Coturnos',
    factoryName: 'Indústria de Calçados Serrana Couros',
    sellerName: 'Serrana Couros MG',
    sellerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    sellerLocation: 'Nova Serrana - MG (Distrito Industrial)',
    sellerRating: 4.9,
    sellerVerified: true,
    isManufacturer: true,
    isWholesaleAvailable: true,
    wholesaleTiers: [
      { minQuantity: 1, pricePerUnit: 189.90 },
      { minQuantity: 6, pricePerUnit: 145.00 },
      { minQuantity: 12, pricePerUnit: 129.00 }
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    colors: ['Café Rústico', 'Preto Fosco', 'Caramelo'],
    images: [
      GENERATED_BOOT,
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80'
    ],
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    shippingCost: 0,
    shippingDays: 2,
    stock: 85,
    featured: true,
    flashDeal: true,
    flashDealEndTime: '2026-08-11T23:59:59Z',
    tags: ['Nova Serrana', 'Couro Legítimo', 'Resistente', 'Trabalho e Estilo']
  }
];

// Clean Start: zero publications
export const INITIAL_PRODUCTS: Product[] = [];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'FRETEGRATIS_NS',
    description: 'Frete Grátis em compras acima de R$ 99',
    discountType: 'free_shipping',
    value: 0,
    minOrderValue: 99.00,
    validUntil: '2026-12-31',
    isPopular: true
  },
  {
    code: 'NOVASERRANA10',
    description: '10% de desconto em todo o departamento de Calçados',
    discountType: 'percent',
    value: 10,
    minOrderValue: 80.00,
    validUntil: '2026-12-31',
    isPopular: true
  }
];

export const INITIAL_LIVES: LiveStream[] = [];

export const INITIAL_REVIEWS: Review[] = [];

export const INITIAL_CHAT: ChatConversation[] = [];

export const INITIAL_USER: UserProfile = {
  name: 'Vanessa Meira',
  email: 'meiravanessa811@gmail.com',
  phone: '(31) 99876-5432',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  coins: 100,
  cpf: '123.456.789-00',
  addresses: [
    {
      id: 'addr-01',
      fullName: 'Vanessa Meira',
      street: 'Avenida Brasil',
      number: '1250',
      complement: 'Apto 302',
      neighborhood: 'Savassi',
      city: 'Belo Horizonte',
      state: 'MG',
      zipCode: '30140-001',
      isDefault: true
    }
  ],
  favoriteProductIds: [],
  claimCheckinToday: false
};

export const INITIAL_ORDERS: Order[] = [];
