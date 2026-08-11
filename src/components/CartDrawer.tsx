import React, { useState } from 'react';
import { 
  X, Trash2, Plus, Minus, Tag, Coins, Truck, ArrowRight, ShoppingBag, ShieldCheck, Factory
} from 'lucide-react';
import { CartItem, Coupon } from '../types';
import { formatBRL } from '../lib/utils';
import { INITIAL_COUPONS } from '../data/mockData';

interface CartDrawerProps {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onToggleSelectItem: (id: string) => void;
  userCoins: number;
  onProceedToCheckout: (appliedCoupon: Coupon | null, useCoins: boolean) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onToggleSelectItem,
  userCoins,
  onProceedToCheckout
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [useCoins, setUseCoins] = useState(false);
  const [couponError, setCouponError] = useState('');

  const selectedItems = cart.filter((i) => i.selectedForCheckout);

  const subtotal = selectedItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  // Calculate Coupon discount
  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percent') {
      couponDiscount = (subtotal * appliedCoupon.value) / 100;
    } else if (appliedCoupon.discountType === 'fixed') {
      couponDiscount = Math.min(subtotal, appliedCoupon.value);
    }
  }

  // Calculate Coins discount (100 coins = R$ 1.00)
  const coinsDiscount = useCoins ? Math.min(subtotal - couponDiscount, userCoins / 100) : 0;

  // Shipping cost estimate
  const shippingCost = subtotal >= 99 || (appliedCoupon && appliedCoupon.discountType === 'free_shipping') ? 0 : 14.90;

  const total = Math.max(0, subtotal - couponDiscount - coinsDiscount + shippingCost);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const found = INITIAL_COUPONS.find(
      (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase()
    );

    if (found) {
      if (subtotal < found.minOrderValue) {
        setCouponError(`Cupom válido apenas para compras acima de ${formatBRL(found.minOrderValue)}`);
      } else {
        setAppliedCoupon(found);
        setCouponCode('');
      }
    } else {
      setCouponError('Cupom inválido ou expirado');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 bg-gray-900 text-white flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h3 className="font-extrabold text-base">Meu Carrinho ({cart.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-800 text-gray-300 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-gray-900 font-bold text-sm">Seu carrinho está vazio</p>
              <p className="text-gray-500 text-xs max-w-xs mx-auto">
                Explore as ofertas de calçados direto das fábricas de Nova Serrana e adicione itens!
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                  item.selectedForCheckout
                    ? 'border-amber-400 bg-amber-50/30'
                    : 'border-gray-200 bg-white opacity-60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.selectedForCheckout}
                  onChange={() => onToggleSelectItem(item.id)}
                  className="mt-3 rounded text-amber-600 focus:ring-amber-500"
                />

                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-16 h-16 rounded-xl object-cover border"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 text-[10px] text-gray-500 font-bold">
                    <Factory className="w-3 h-3 text-amber-600 shrink-0" />
                    <span className="truncate">{item.product.factoryName}</span>
                  </div>

                  <h4 className="text-xs font-bold text-gray-900 truncate">
                    {item.product.title}
                  </h4>

                  <div className="text-[11px] text-gray-500 mt-0.5">
                    Tamanho: <span className="font-bold text-gray-800">{item.selectedSize}</span> • Cor: <span className="font-bold text-gray-800">{item.selectedColor}</span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-black text-amber-700">
                      {formatBRL(item.unitPrice * item.quantity)}
                    </span>

                    <div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-100 text-gray-700"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-100 text-gray-700"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
            
            {/* Coupon input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Cupom (ex: NOVASERRANA10)"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-300 rounded-xl uppercase font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-gray-900 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Aplicar
              </button>
            </form>

            {couponError && <p className="text-[10px] text-red-600 font-bold">{couponError}</p>}

            {appliedCoupon && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-2 rounded-xl text-xs flex justify-between items-center font-bold">
                <span>Cupom {appliedCoupon.code} aplicado!</span>
                <button
                  onClick={() => setAppliedCoupon(null)}
                  className="text-emerald-700 hover:text-red-600 text-[10px]"
                >
                  Remover
                </button>
              </div>
            )}

            {/* NovaCoins Toggle */}
            <div className="flex items-center justify-between p-2.5 bg-amber-100/60 rounded-xl border border-amber-200">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-amber-600 fill-amber-500" />
                <div>
                  <div className="text-xs font-bold text-amber-950">Usar {userCoins} NovaCoins</div>
                  <div className="text-[10px] text-amber-800">
                    Desconto de {formatBRL(userCoins / 100)}
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={useCoins}
                onChange={(e) => setUseCoins(e.target.checked)}
                className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
              />
            </div>

            {/* Summary calculation */}
            <div className="space-y-1 text-xs text-gray-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal ({selectedItems.length} itens):</span>
                <span className="font-bold text-gray-900">{formatBRL(subtotal)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Desconto Cupom:</span>
                  <span>-{formatBRL(couponDiscount)}</span>
                </div>
              )}

              {coinsDiscount > 0 && (
                <div className="flex justify-between text-amber-700 font-bold">
                  <span>Desconto NovaCoins:</span>
                  <span>-{formatBRL(coinsDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Frete Estimado:</span>
                <span className="font-bold text-gray-900">
                  {shippingCost === 0 ? 'GRÁTIS' : formatBRL(shippingCost)}
                </span>
              </div>

              <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-300">
                <span>Total:</span>
                <span className="text-amber-700">{formatBRL(total)}</span>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            <button
              disabled={selectedItems.length === 0}
              onClick={() => onProceedToCheckout(appliedCoupon, useCoins)}
              className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 disabled:opacity-50 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98"
            >
              <span>Continuar para Pagamento</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
