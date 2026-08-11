import React, { useState } from 'react';
import { 
  User, MapPin, Coins, ShoppingBag, Heart, ShieldCheck, HelpCircle, 
  Sparkles, Check, Plus, CreditCard, ChevronRight, Store, Code
} from 'lucide-react';
import { AppMode, Order, UserProfile } from '../types';
import { formatBRL } from '../lib/utils';

interface UserProfileViewProps {
  user: UserProfile;
  orders: Order[];
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onClaimDailyCheckin: () => void;
  onOpenOrderTracking: () => void;
  onClose: () => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  orders,
  mode,
  onModeChange,
  onClaimDailyCheckin,
  onOpenOrderTracking,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses' | 'coins' | 'support'>('profile');

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 my-6 shadow-sm space-y-6">
      
      {/* User Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-gradient-to-r from-gray-900 to-amber-950 text-white rounded-2xl shadow-md">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-md"
            referrerPolicy="no-referrer"
          />
          <div>
            <h2 className="font-black text-lg text-white">{user.name}</h2>
            <p className="text-xs text-amber-200 font-medium">{user.email} • {user.phone}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-amber-500 text-gray-950 font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                Comprador VIP NovaSerrana
              </span>
            </div>
          </div>
        </div>

        {/* Mode Switch Pills */}
        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-full backdrop-blur-xs">
          <button
            onClick={() => onModeChange('buyer')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
              mode === 'buyer' ? 'bg-amber-500 text-gray-950' : 'text-white hover:bg-white/10'
            }`}
          >
            Comprador
          </button>
          <button
            onClick={() => onModeChange('seller')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
              mode === 'seller' ? 'bg-amber-500 text-gray-950' : 'text-white hover:bg-white/10'
            }`}
          >
            Vendedor
          </button>
          <button
            onClick={() => onModeChange('dev')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
              mode === 'dev' ? 'bg-amber-500 text-gray-950' : 'text-white hover:bg-white/10'
            }`}
          >
            Dev
          </button>
        </div>
      </div>

      {/* Profile Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'profile' ? 'bg-amber-600 text-white shadow-xs' : 'bg-gray-100 text-gray-700'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Visão Geral</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'addresses' ? 'bg-amber-600 text-white shadow-xs' : 'bg-gray-100 text-gray-700'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Endereços</span>
        </button>

        <button
          onClick={() => setActiveTab('coins')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'coins' ? 'bg-amber-600 text-white shadow-xs' : 'bg-gray-100 text-gray-700'
          }`}
        >
          <Coins className="w-4 h-4 text-amber-300" />
          <span>NovaCoins ({user.coins})</span>
        </button>

        <button
          onClick={() => setActiveTab('support')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === 'support' ? 'bg-amber-600 text-white shadow-xs' : 'bg-gray-100 text-gray-700'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Suporte & FAQ</span>
        </button>
      </div>

      {/* TAB 1: Profile Overview */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          
          {/* Quick stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div
              onClick={onOpenOrderTracking}
              className="bg-amber-50 p-4 rounded-2xl border border-amber-200 cursor-pointer hover:shadow-md transition-all"
            >
              <ShoppingBag className="w-6 h-6 text-amber-600 mb-1" />
              <div className="font-black text-xl text-amber-900">{orders.length}</div>
              <div className="text-xs text-amber-800 font-bold">Meus Pedidos ➔</div>
            </div>

            <div
              onClick={() => setActiveTab('coins')}
              className="bg-amber-50 p-4 rounded-2xl border border-amber-200 cursor-pointer hover:shadow-md transition-all"
            >
              <Coins className="w-6 h-6 text-amber-600 fill-amber-500 mb-1" />
              <div className="font-black text-xl text-amber-900">{user.coins}</div>
              <div className="text-xs text-amber-800 font-bold">NovaCoins ➔</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
              <MapPin className="w-6 h-6 text-gray-600 mb-1" />
              <div className="font-black text-xl text-gray-900">{user.addresses.length}</div>
              <div className="text-xs text-gray-600 font-bold">Endereços Salvos</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
              <ShieldCheck className="w-6 h-6 text-emerald-600 mb-1" />
              <div className="font-black text-xl text-gray-900">100%</div>
              <div className="text-xs text-gray-600 font-bold">Garantia NovaSerrana</div>
            </div>
          </div>

          {/* Daily checkin reward box */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-5 rounded-2xl flex items-center justify-between shadow-md">
            <div>
              <div className="flex items-center gap-1.5 font-black text-base">
                <Sparkles className="w-5 h-5 fill-white" />
                <span>Check-in Diário NovaCoins</span>
              </div>
              <p className="text-xs text-amber-100 mt-0.5">
                Entre todos os dias no aplicativo para ganhar moedas de desconto no frete e produtos!
              </p>
            </div>

            <button
              disabled={user.claimCheckinToday}
              onClick={onClaimDailyCheckin}
              className="px-5 py-2.5 bg-gray-950 text-amber-400 disabled:bg-gray-800 disabled:text-gray-400 font-black text-xs rounded-xl shadow-lg shrink-0 transition-transform active:scale-95"
            >
              {user.claimCheckinToday ? 'Coletado Hoje ✓' : 'Resgatar +10 Moedas'}
            </button>
          </div>

        </div>
      )}

      {/* TAB 2: Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-gray-900">Endereços Cadastrados:</h3>
          <div className="space-y-3">
            {user.addresses.map((a) => (
              <div key={a.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs text-gray-700">
                <div className="font-bold text-gray-900">{a.fullName}</div>
                <div>{a.street}, nº {a.number} {a.complement}</div>
                <div>{a.neighborhood} — {a.city}/{a.state} • CEP {a.zipCode}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Coins info */}
      {activeTab === 'coins' && (
        <div className="space-y-4 text-xs text-gray-700">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
            <h4 className="font-black text-amber-900 text-sm mb-1">Como usar NovaCoins:</h4>
            <p>100 NovaCoins equivalem a R$ 1,00 de desconto no carrinho de compras. Acumule moedas avaliando produtos recebidos e fazendo o check-in diário!</p>
          </div>
        </div>
      )}

      {/* TAB 4: Support */}
      {activeTab === 'support' && (
        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-gray-900 text-sm">Central de Atendimento ao Cliente:</h4>
          <p className="text-gray-600">
            Horário de atendimento: Segunda a Sexta das 08h às 18h.<br/>
            E-mail: suporte@novaserranamarketplace.com.br<br/>
            WhatsApp Oficial: (37) 99999-8888
          </p>
        </div>
      )}

    </div>
  );
};
