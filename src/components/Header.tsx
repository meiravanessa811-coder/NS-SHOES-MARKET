import React, { useState } from 'react';
import { 
  Search, ShoppingCart, Heart, User, Store, Code, ShoppingBag, 
  Sparkles, Coins, Mic, SlidersHorizontal, MapPin, MessageSquareText
} from 'lucide-react';
import { AppMode, ProductCategory, UserProfile } from '../types';

interface HeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
  onOpenChats: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: ProductCategory | 'Todas';
  onCategorySelect: (category: ProductCategory | 'Todas') => void;
  user: UserProfile;
  onOpenLiveFeed: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  onModeChange,
  cartCount,
  onOpenCart,
  onOpenProfile,
  onOpenChats,
  searchQuery,
  onSearchChange,
  user,
  onOpenLiveFeed
}) => {
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = () => {
    setIsListening(true);
    setTimeout(() => {
      onSearchChange('Tênis Esportivo Nova Serrana');
      setIsListening(false);
    }, 1500);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Banner Announcement */}
      <div className="bg-indigo-600 text-white text-xs py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            <span className="bg-white/20 font-bold px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase">
              🏭 Polo Calçadista MG
            </span>
            <span className="font-medium">
              Compre direto das Fábricas de Nova Serrana • Atacado & Varejo
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-xs font-medium">
            <span className="flex items-center gap-1 text-indigo-100">
              <MapPin className="w-3.5 h-3.5" /> Nova Serrana, MG
            </span>
            <span>Atendimento: (37) 3226-0000</span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-6 py-3.5">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => onModeChange('buyer')}
            >
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-extrabold tracking-tight text-indigo-600 leading-none">
                  NS <span className="text-slate-900">Market</span>
                </h1>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wider mt-0.5 uppercase">
                  Polo Nova Serrana
                </p>
              </div>
            </div>

            {/* Mode Switcher Pills */}
            <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200/80 ml-1">
              <button
                onClick={() => onModeChange('buyer')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  mode === 'buyer'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Modo Comprador / Visualizador"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Comprador</span>
              </button>

              <button
                onClick={() => onModeChange('seller')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  mode === 'seller'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Modo Vendedor / Fábrica de Nova Serrana"
              >
                <Store className="w-3.5 h-3.5" />
                <span>Vendedor</span>
              </button>

              <button
                onClick={() => onModeChange('dev')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  mode === 'dev'
                    ? 'bg-slate-900 text-amber-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Modo Desenvolvedor / Simulador Admin"
              >
                <Code className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Dev Mode</span>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Pesquisar calçados de Nova Serrana..."
                className="w-full pl-10 pr-20 py-2 bg-slate-100 border-none focus:ring-2 focus:ring-indigo-500 text-sm text-slate-900 rounded-full outline-none transition-all placeholder:text-slate-400 font-medium"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />

              <div className="absolute right-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  className={`p-1.5 rounded-full hover:bg-slate-200 transition-colors ${
                    isListening ? 'text-indigo-600 animate-pulse bg-indigo-50' : 'text-slate-400'
                  }`}
                  title="Pesquisar por voz"
                >
                  <Mic className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenLiveFeed}
                  className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-700 text-xs font-extrabold rounded-full transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                  <span>Lives</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Coins Badge */}
            <button
              onClick={onOpenProfile}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold transition-colors border border-indigo-100"
              title="Minhas NovaCoins"
            >
              <Coins className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>{user.coins}</span>
              <span className="text-[10px] text-indigo-500 font-medium">Moedas</span>
            </button>

            {/* Seller Chat Icon */}
            <button
              onClick={onOpenChats}
              className="relative p-2 text-slate-600 hover:text-indigo-600 hover:bg-slate-100 rounded-full transition-colors"
              title="Mensagens com Vendedores"
            >
              <MessageSquareText className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white" />
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 hover:bg-slate-100 text-slate-800 rounded-full transition-colors"
              title="Carrinho de Compras"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-0.5 hover:bg-slate-100 rounded-full transition-colors"
              title="Meu Perfil"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover border-2 border-slate-200 shadow-xs"
                referrerPolicy="no-referrer"
              />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
