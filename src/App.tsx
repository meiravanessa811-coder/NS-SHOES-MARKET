import React, { useState } from 'react';
import { 
  Header 
} from './components/Header';
import { NavbarCategory } from './components/NavbarCategory';
import { BannerCarousel } from './components/BannerCarousel';
import { FlashDeals } from './components/FlashDeals';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SellerChatModal } from './components/SellerChatModal';
import { LiveVideoFeed } from './components/LiveVideoFeed';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ReviewModal } from './components/ReviewModal';
import { SellerDashboard } from './components/SellerDashboard';
import { DevModePanel } from './components/DevModePanel';
import { SupermarketSection } from './components/SupermarketSection';
import { UserProfileView } from './components/UserProfileView';

import { 
  AppMode, ProductCategory, Product, CartItem, Order, Coupon, 
  ChatConversation, ChatMessage, DevLog, Review 
} from './types';
import { 
  INITIAL_PRODUCTS, INITIAL_CHAT, INITIAL_USER, INITIAL_ORDERS, INITIAL_LIVES, SAMPLE_DEMO_PRODUCTS 
} from './data/mockData';
import { calculateWholesalePrice } from './lib/utils';
import { 
  ShoppingBag, Sparkles, SlidersHorizontal, ShieldCheck, Factory, Truck, Flame, ArrowUpRight, Store
} from 'lucide-react';

export default function App() {
  // App Mode State: 'buyer' | 'seller' | 'dev'
  const [mode, setMode] = useState<AppMode>('buyer');

  // Search & Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'Todas'>('Todas');
  const [minRatingFilter, setMinRatingFilter] = useState<number>(0);
  const [wholesaleOnlyFilter, setWholesaleOnlyFilter] = useState(false);
  const [freeShippingOnlyFilter, setFreeShippingOnlyFilter] = useState(false);

  // Core Data State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [user, setUser] = useState(INITIAL_USER);
  const [chats, setChats] = useState<ChatConversation[]>(INITIAL_CHAT);

  // Active Modals & Selection State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeChat, setActiveChat] = useState<ChatConversation | null>(null);
  const [reviewingOrder, setReviewingOrder] = useState<Order | null>(null);

  // Applied Coupon & Coins for Checkout
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [useCoins, setUseCoins] = useState(false);

  // Modal Controllers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLiveOpen, setIsLiveOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);

  // System Logs for Dev Mode
  const [devLogs, setDevLogs] = useState<DevLog[]>([
    {
      id: 'log-1',
      timestamp: new Date().toLocaleTimeString('pt-BR'),
      type: 'info',
      message: 'Plataforma inicializada do zero sem publicações',
      details: 'Pronta para cadastro de novos calçados e produtos.'
    }
  ]);

  const addLog = (type: DevLog['type'], message: string) => {
    setDevLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString('pt-BR'),
        type,
        message
      },
      ...prev
    ]);
  };

  const handleResetData = () => {
    setProducts([]);
    setOrders([]);
    setCart([]);
    setChats([]);
    addLog('info', 'Sistema reinicializado do zero sem nenhuma publicação.');
  };

  const handleLoadSampleData = () => {
    setProducts(SAMPLE_DEMO_PRODUCTS);
    addLog('info', 'Anúncios de demonstração carregados com sucesso.');
  };

  // Cart Handlers
  const handleAddToCart = (
    product: Product,
    selectedSize: number | string,
    selectedColor: string,
    quantityOrEvent: number | React.MouseEvent = 1
  ) => {
    if (typeof quantityOrEvent !== 'number' && quantityOrEvent.stopPropagation) {
      quantityOrEvent.stopPropagation();
    }

    const qty = typeof quantityOrEvent === 'number' ? quantityOrEvent : 1;
    const unitPrice = calculateWholesalePrice(product.price, product.wholesaleTiers, qty);

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (ci) => ci.product.id === product.id && ci.selectedSize === selectedSize && ci.selectedColor === selectedColor
      );

      if (existingIdx >= 0) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + qty;
        updated[existingIdx].quantity = newQty;
        updated[existingIdx].unitPrice = calculateWholesalePrice(product.price, product.wholesaleTiers, newQty);
        return updated;
      }

      return [
        ...prev,
        {
          id: `cart-${Date.now()}-${Math.random()}`,
          product,
          selectedSize,
          selectedColor,
          quantity: qty,
          selectedForCheckout: true,
          unitPrice
        }
      ];
    });

    addLog('success', `Item adicionado ao carrinho: ${product.title} (Qtd: ${qty})`);
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              unitPrice: calculateWholesalePrice(item.product.price, item.product.wholesaleTiers, newQty)
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
  };

  const handleToggleCartItemSelect = (cartItemId: string) => {
    setCart((prev) =>
      prev.map((i) => (i.id === cartItemId ? { ...i, selectedForCheckout: !i.selectedForCheckout } : i))
    );
  };

  const handleProceedToCheckout = (coupon: Coupon | null, coinsFlag: boolean) => {
    setAppliedCoupon(coupon);
    setUseCoins(coinsFlag);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Order Handlers
  const handleOrderCompleted = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    // remove checked out items from cart
    setCart((prev) => prev.filter((i) => !i.selectedForCheckout));
    if (useCoins) {
      setUser((u) => ({ ...u, coins: Math.max(0, u.coins - newOrder.coinsUsed) }));
    }
    addLog('success', `Pedido ${newOrder.orderNumber} realizado via ${newOrder.paymentMethod.toUpperCase()}`);
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const statusSequence: Order['status'][] = [
            'payment_confirmed',
            'in_preparation',
            'shipped',
            'in_transit',
            'out_for_delivery',
            'delivered'
          ];
          const currentIdx = statusSequence.indexOf(ord.status);
          if (currentIdx < statusSequence.length - 1) {
            const nextStatus = statusSequence[currentIdx + 1];
            const updatedHistory = ord.history.map((h) => {
              if (h.status === nextStatus) {
                return {
                  ...h,
                  completed: true,
                  date: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
                };
              }
              return h;
            });
            return {
              ...ord,
              status: nextStatus,
              history: updatedHistory,
              updatedAt: new Date().toLocaleTimeString('pt-BR')
            };
          }
        }
        return ord;
      })
    );
    addLog('info', `Status do pedido ${orderId} avançado no simulador.`);
  };

  // Seller Chat Handler
  const handleOpenChatWithSeller = (product: Product) => {
    let existing = chats.find((c) => c.sellerName === product.sellerName);
    if (!existing) {
      existing = {
        id: `chat-${Date.now()}`,
        sellerName: product.sellerName,
        sellerAvatar: product.sellerAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        factoryName: product.factoryName,
        lastMessage: 'Olá! Como podemos ajudar você hoje?',
        lastMessageTime: 'Agora',
        unreadCount: 0,
        messages: [
          {
            id: 'm1',
            sender: 'seller',
            text: `Olá! Bem-vindo ao atendimento oficial da fábrica ${product.factoryName} em Nova Serrana. Como posso te ajudar com o modelo ${product.title}?`,
            timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            productId: product.id,
            productTitle: product.title,
            productImage: product.images[0],
            productPrice: product.price
          }
        ]
      };
      setChats((prev) => [existing!, ...prev]);
    }
    setActiveChat(existing);
  };

  const handleSendMessage = (text: string) => {
    if (!activeChat) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'buyer',
      text,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...activeChat.messages, userMsg];

    setChats((prev) =>
      prev.map((c) => (c.id === activeChat.id ? { ...c, messages: updatedMessages, lastMessage: text } : c))
    );
    setActiveChat({ ...activeChat, messages: updatedMessages, lastMessage: text });

    // Simulated automated factory reply
    setTimeout(() => {
      const autoReplyText = text.toLowerCase().includes('atacado')
        ? 'Para compras no atacado acima de 12 pares, oferecemos tabela especial com frete direto de fábrica para todo o Brasil. Você pode fechar o pedido pelo carrinho!'
        : text.toLowerCase().includes('38') || text.toLowerCase().includes('tamanho')
        ? 'Temos disponibilidade do tamanho solicitado em estoque pronta entrega na fábrica em Nova Serrana - MG!'
        : 'Perfeito! Nosso prazo de despacho é de até 24h úteis após a confirmação do pagamento. Qualquer outra dúvida, estou à disposição!';

      const sellerMsg: ChatMessage = {
        id: `m-reply-${Date.now()}`,
        sender: 'seller',
        text: autoReplyText,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat.id
            ? { ...c, messages: [...updatedMessages, sellerMsg], lastMessage: autoReplyText }
            : c
        )
      );

      setActiveChat((curr) => (curr ? { ...curr, messages: [...curr.messages, sellerMsg] } : null));
    }, 1200);
  };

  // Review & Rewards Handler
  const handleSubmitReview = (review: Review) => {
    if (reviewingOrder) {
      setOrders((prev) =>
        prev.map((o) => (o.id === reviewingOrder.id ? { ...o, reviewed: true } : o))
      );
      setUser((u) => ({ ...u, coins: u.coins + 50 }));
      addLog('success', `Avaliação publicada para o pedido ${reviewingOrder.orderNumber}. +50 NovaCoins creditados!`);
    }
    setReviewingOrder(null);
  };

  const handleClaimDailyCheckin = () => {
    if (!user.claimCheckinToday) {
      setUser((u) => ({ ...u, coins: u.coins + 10, claimCheckinToday: true }));
      addLog('success', 'Check-in diário realizado! +10 NovaCoins adicionados à carteira.');
    }
  };

  // Dev mode helpers
  const handleDevAddCoins = (amount: number) => {
    setUser((u) => ({ ...u, coins: u.coins + amount }));
    addLog('info', `Simulador Dev: +${amount} NovaCoins adicionadas à carteira do usuário.`);
  };

  const handleDevResetData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
    setUser(INITIAL_USER);
    setDevLogs([{ id: 'reset', timestamp: new Date().toLocaleTimeString(), type: 'info', message: 'Dados resetados para padrão.' }]);
  };

  // Filter products logic
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.factoryName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRating = p.rating >= minRatingFilter;
    const matchesWholesale = !wholesaleOnlyFilter || p.isWholesaleAvailable;
    const matchesFreeShipping = !freeShippingOnlyFilter || p.shippingCost === 0;

    return matchesCategory && matchesSearch && matchesRating && matchesWholesale && matchesFreeShipping;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-16">
      
      {/* Header */}
      <Header
        mode={mode}
        onModeChange={setMode}
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenChats={() => {
          if (chats.length > 0) setActiveChat(chats[0]);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        user={user}
        onOpenLiveFeed={() => setIsLiveOpen(true)}
      />

      {/* Categories Bar */}
      <NavbarCategory
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        onOpenLiveFeed={() => setIsLiveOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        
        {/* Mode Conditional Views */}

        {/* 1. SELLER MODE */}
        {mode === 'seller' && (
          <SellerDashboard
            products={products}
            orders={orders}
            onAddProduct={(newProd) => setProducts((prev) => [newProd, ...prev])}
            onDeleteProduct={(id) => setProducts((prev) => prev.filter((p) => p.id !== id))}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onOpenLiveFeed={() => setIsLiveOpen(true)}
          />
        )}

        {/* 2. DEV MODE */}
        {mode === 'dev' && (
          <DevModePanel
            orders={orders}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onAddCoins={handleDevAddCoins}
            onResetData={handleDevResetData}
            onLoadSampleData={handleLoadSampleData}
            logs={devLogs}
          />
        )}

        {/* 3. BUYER MODE (Default Marketplace View) */}
        {mode === 'buyer' && (
          <div className="space-y-6">
            
            {/* Bento Grid Featured Top Block */}
            <div className="grid grid-cols-12 gap-6">
              {/* Primary Bento Banner */}
              <div className="col-span-12 lg:col-span-8">
                <BannerCarousel onSelectBannerCategory={(cat) => setSelectedCategory(cat as any)} />
              </div>

              {/* Side Bento Quick Card */}
              <div className="col-span-12 lg:col-span-4 bg-white rounded-[2rem] p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between my-2">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                      🏭 Polo Nova Serrana
                    </span>
                    <button
                      onClick={handleClaimDailyCheckin}
                      disabled={user.claimCheckinToday}
                      className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
                        user.claimCheckinToday
                          ? 'bg-slate-100 text-slate-400'
                          : 'bg-amber-100 text-amber-900 hover:bg-amber-200 cursor-pointer'
                      }`}
                    >
                      {user.claimCheckinToday ? '✓ Check-in Hoje' : '+10 Coins Hoje'}
                    </button>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 leading-tight mb-2">
                    Compre Direto das Fábricas
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    Tênis esportivos, chuteiras e botas direto de Nova Serrana/MG com nota fiscal e garantia de fábrica.
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Fábricas Ativas:</span>
                    <span className="font-extrabold text-slate-900">120+ Verificadas</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Entregas no Brasil:</span>
                    <span className="font-bold text-emerald-600">Express & Atacado</span>
                  </div>

                  <button
                    onClick={() => setMode('seller')}
                    className="w-full py-2.5 bg-slate-900 hover:bg-indigo-600 text-white font-extrabold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Store className="w-4 h-4" />
                    <span>Cadastrar Minha Fábrica</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Flash Deals Section */}
            <FlashDeals
              products={products}
              onSelectProduct={(product) => setSelectedProduct(product)}
            />

            {/* Specialized Supermarket Section */}
            {(selectedCategory === 'Todas' || selectedCategory === 'Supermercado') && (
              <SupermarketSection
                products={products}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onAddToCart={(p, sz, cl, e) => handleAddToCart(p, sz, cl, e)}
              />
            )}

            {/* Filter Bar & Header */}
            <div className="bg-white p-5 rounded-[2rem] border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <span>Catálogo de Produtos</span>
                  <span className="text-xs bg-indigo-100 text-indigo-700 font-extrabold px-3 py-0.5 rounded-full">
                    {filteredProducts.length} itens
                  </span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedCategory === 'Todas'
                    ? 'Exibindo calçados e produtos de todas as categorias em Nova Serrana'
                    : `Filtrado por: ${selectedCategory}`}
                </p>
              </div>

              {/* Quick Filters */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-700">
                <button
                  onClick={() => setWholesaleOnlyFilter(!wholesaleOnlyFilter)}
                  className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                    wholesaleOnlyFilter ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  Atacado Lojista
                </button>

                <button
                  onClick={() => setFreeShippingOnlyFilter(!freeShippingOnlyFilter)}
                  className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                    freeShippingOnlyFilter ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  Frete Grátis
                </button>

                <select
                  value={minRatingFilter}
                  onChange={(e) => setMinRatingFilter(parseFloat(e.target.value))}
                  className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 rounded-full text-xs font-bold outline-none"
                >
                  <option value={0}>Todas as avaliações</option>
                  <option value={4.5}>★ 4.5 e acima</option>
                  <option value={4.8}>★ 4.8 e acima</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-200/80 shadow-sm max-w-xl mx-auto my-6 space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900">
                    Nenhuma publicação cadastrada
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    Sua plataforma está pronta para uso do zero! Mude para o <strong>Modo Vendedor</strong> para publicar o primeiro calçado ou produto.
                  </p>
                </div>
                <button
                  onClick={() => setMode('seller')}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-full shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Store className="w-4 h-4" />
                  <span>Cadastrar Primeira Publicação</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={(p) => setSelectedProduct(p)}
                    onAddToCart={(p, sz, cl, e) => handleAddToCart(p, sz, cl, e)}
                  />
                ))}
              </div>
            )}

            {/* Active Orders Track View if user has orders */}
            <OrderTrackingView
              orders={orders}
              onAdvanceOrderStatus={handleAdvanceOrderStatus}
              onOpenReviewModal={(order) => setReviewingOrder(order)}
            />

          </div>
        )}

      </main>

      {/* Active Modals Rendering */}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(prod, sz, cl, qty) => {
            handleAddToCart(prod, sz, cl, qty);
            setSelectedProduct(null);
          }}
          onBuyNow={(prod, sz, cl, qty) => {
            handleAddToCart(prod, sz, cl, qty);
            setSelectedProduct(null);
            setIsCartOpen(true);
          }}
          onOpenChatWithSeller={(prod) => {
            setSelectedProduct(null);
            handleOpenChatWithSeller(prod);
          }}
        />
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onToggleSelectItem={handleToggleCartItemSelect}
          userCoins={user.coins}
          onProceedToCheckout={handleProceedToCheckout}
        />
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          items={cart.filter((i) => i.selectedForCheckout)}
          user={user}
          appliedCoupon={appliedCoupon}
          useCoins={useCoins}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderCompleted={handleOrderCompleted}
        />
      )}

      {/* Live Stream / Video Reels Feed */}
      {isLiveOpen && (
        <LiveVideoFeed
          lives={INITIAL_LIVES}
          onClose={() => setIsLiveOpen(false)}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
        />
      )}

      {/* Seller Chat Dialog */}
      {activeChat && (
        <SellerChatModal
          chat={activeChat}
          onClose={() => setActiveChat(null)}
          onSendMessage={handleSendMessage}
          activeProduct={selectedProduct || undefined}
        />
      )}

      {/* Post-Delivery Review Modal */}
      {reviewingOrder && (
        <ReviewModal
          order={reviewingOrder}
          onClose={() => setReviewingOrder(null)}
          onSubmitReview={handleSubmitReview}
        />
      )}

      {/* User Profile View */}
      {isProfileOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-3xl rounded-3xl p-4 my-auto relative max-h-[92vh] overflow-y-auto">
            <UserProfileView
              user={user}
              orders={orders}
              mode={mode}
              onModeChange={(m) => {
                setMode(m);
                setIsProfileOpen(false);
              }}
              onClaimDailyCheckin={handleClaimDailyCheckin}
              onOpenOrderTracking={() => setIsProfileOpen(false)}
              onClose={() => setIsProfileOpen(false)}
            />
            <button
              onClick={() => setIsProfileOpen(false)}
              className="mt-2 w-full py-2.5 bg-gray-900 text-white font-bold text-xs rounded-xl"
            >
              Fechar Perfil
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
