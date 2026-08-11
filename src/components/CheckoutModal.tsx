import React, { useState } from 'react';
import { 
  X, MapPin, Truck, CreditCard, QrCode, FileText, CheckCircle2, 
  Copy, ShieldCheck, ArrowRight, Coins, Plus, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Coupon, Order, UserProfile } from '../types';
import { formatBRL, generateOrderNumber, generateTrackingCode } from '../lib/utils';

interface CheckoutModalProps {
  items: CartItem[];
  user: UserProfile;
  appliedCoupon: Coupon | null;
  useCoins: boolean;
  onClose: () => void;
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  items,
  user,
  appliedCoupon,
  useCoins,
  onClose,
  onOrderCompleted
}) => {
  const [step, setStep] = useState<'address' | 'shipping' | 'payment' | 'confirmation'>('address');
  const [selectedAddressId, setSelectedAddressId] = useState(user.addresses[0]?.id || 'addr-01');
  const [shippingCarrier, setShippingCarrier] = useState('Express Transportadora Nova Serrana');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card' | 'boleto' | 'coins'>('pix');
  const [isCopiedPix, setIsCopiedPix] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // New Address form toggle
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newStreet, setNewStreet] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newZipCode, setNewZipCode] = useState('');

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percent') {
      couponDiscount = (subtotal * appliedCoupon.value) / 100;
    } else if (appliedCoupon.discountType === 'fixed') {
      couponDiscount = Math.min(subtotal, appliedCoupon.value);
    }
  }

  const coinsDiscount = useCoins ? Math.min(subtotal - couponDiscount, user.coins / 100) : 0;
  const shippingAmount = subtotal >= 99 || (appliedCoupon && appliedCoupon.discountType === 'free_shipping') ? 0 : 14.90;
  const totalAmount = Math.max(0, subtotal - couponDiscount - coinsDiscount + shippingAmount);

  const selectedAddress = user.addresses.find((a) => a.id === selectedAddressId) || user.addresses[0];

  const handleCreateOrder = () => {
    const orderNumber = generateOrderNumber();
    const trackingCode = generateTrackingCode();

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      orderNumber,
      items,
      subtotal,
      discountAmount: couponDiscount,
      coinsUsed: useCoins ? user.coins : 0,
      coinsDiscount,
      shippingAmount,
      totalAmount,
      shippingAddress: selectedAddress,
      shippingMethod: shippingCarrier,
      paymentMethod,
      paymentDetails: {
        pixQrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=NOVASERRANA-PIX-PAYMENT-2026',
        pixCopyKey: `00020126580014br.gov.bcb.pix0136ns-${orderNumber}-novaserrana-0215${totalAmount.toFixed(2)}`,
        boletoBarcode: '34191.09008 61713.927301 00000.123456 1 984200000' + Math.floor(totalAmount * 100)
      },
      status: 'payment_confirmed',
      trackingCode,
      estimatedDeliveryDate: '13/08/2026',
      createdAt: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      updatedAt: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      sellerName: items[0]?.product.sellerName || 'Fábrica Nova Serrana',
      reviewed: false,
      history: [
        {
          status: 'payment_confirmed',
          statusLabel: 'Pagamento Confirmado',
          date: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          description: `Pagamento via ${paymentMethod.toUpperCase()} aprovado com sucesso!`,
          completed: true
        },
        {
          status: 'in_preparation',
          statusLabel: 'Em Separação na Fábrica',
          date: 'Pendente',
          description: 'Aguardando embalagem e emissão de nota fiscal na fábrica em Nova Serrana',
          completed: false
        },
        {
          status: 'shipped',
          statusLabel: 'Despachado',
          date: 'Pendente',
          description: 'Aguardando coleta da transportadora',
          completed: false
        },
        {
          status: 'in_transit',
          statusLabel: 'Em Trânsito',
          date: 'Pendente',
          description: 'Pacote em deslocamento entre hubs',
          completed: false
        },
        {
          status: 'out_for_delivery',
          statusLabel: 'Saiu para Entrega',
          date: 'Pendente',
          description: 'Entregador em rota ao seu endereço',
          completed: false
        },
        {
          status: 'delivered',
          statusLabel: 'Entregue',
          date: 'Pendente',
          description: 'Encomenda entregue',
          completed: false
        }
      ]
    };

    setCreatedOrder(newOrder);
    setStep('confirmation');

    // Confetti explosion
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }

    onOrderCompleted(newOrder);
  };

  const handleCopyPix = () => {
    if (createdOrder?.paymentDetails?.pixCopyKey) {
      navigator.clipboard.writeText(createdOrder.paymentDetails.pixCopyKey);
      setIsCopiedPix(true);
      setTimeout(() => setIsCopiedPix(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col relative animate-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-gray-900 text-white p-4 flex items-center justify-between border-b border-gray-800">
          <div>
            <h3 className="font-black text-base">Finalizar Pedido</h3>
            <p className="text-[11px] text-gray-400">Polo Calçadista de Nova Serrana - MG</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-800 text-gray-300 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps Progress Bar */}
        {step !== 'confirmation' && (
          <div className="bg-amber-50 px-6 py-2.5 border-b border-amber-200 flex justify-between text-xs font-bold text-gray-600">
            <span className={step === 'address' ? 'text-amber-700 font-extrabold underline' : ''}>
              1. Endereço
            </span>
            <span>•</span>
            <span className={step === 'shipping' ? 'text-amber-700 font-extrabold underline' : ''}>
              2. Envios
            </span>
            <span>•</span>
            <span className={step === 'payment' ? 'text-amber-700 font-extrabold underline' : ''}>
              3. Pagamento
            </span>
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* STEP 1: Address */}
          {step === 'address' && (
            <div className="space-y-4">
              <h4 className="font-black text-sm text-gray-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600" />
                Selecione o Endereço de Entrega:
              </h4>

              <div className="space-y-3">
                {user.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start justify-between ${
                      selectedAddressId === addr.id
                        ? 'border-amber-600 bg-amber-50/50 shadow-xs'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs text-gray-900 flex items-center gap-2">
                        <span>{addr.fullName}</span>
                        {addr.isDefault && (
                          <span className="text-[9px] bg-amber-200 text-amber-900 px-2 py-0.2 rounded-full font-extrabold">
                            Padrão
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {addr.street}, nº {addr.number} {addr.complement ? `- ${addr.complement}` : ''}
                      </p>
                      <p className="text-xs text-gray-500">
                        {addr.neighborhood} — {addr.city}/{addr.state} • CEP {addr.zipCode}
                      </p>
                    </div>

                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedAddressId === addr.id ? 'border-amber-600 bg-amber-600 text-white' : 'border-gray-300'
                    }`}>
                      {selectedAddressId === addr.id && <Check className="w-3 h-3" />}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setStep('shipping')}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-transform active:scale-98 shadow-md"
              >
                <span>Avançar para Opções de Envio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Shipping Method */}
          {step === 'shipping' && (
            <div className="space-y-4">
              <h4 className="font-black text-sm text-gray-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-600" />
                Selecione a Modalidade de Envio:
              </h4>

              <div className="space-y-3">
                {[
                  {
                    name: 'Express Transportadora Nova Serrana',
                    desc: 'Entrega rápida direta do hub fabril de Nova Serrana',
                    days: '2 a 3 dias úteis',
                    price: shippingAmount
                  },
                  {
                    name: 'Correios Sedex',
                    desc: 'Entrega expressa nacional',
                    days: '1 a 2 dias úteis',
                    price: shippingAmount + 12.00
                  },
                  {
                    name: 'Retirada Direta na Fábrica em Nova Serrana',
                    desc: 'Retire diretamente no balcão da fábrica sem frete',
                    days: 'Retirada em 24h',
                    price: 0
                  }
                ].map((carrier, idx) => (
                  <div
                    key={idx}
                    onClick={() => setShippingCarrier(carrier.name)}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                      shippingCarrier === carrier.name
                        ? 'border-amber-600 bg-amber-50/50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs text-gray-900">{carrier.name}</div>
                      <p className="text-[11px] text-gray-500">{carrier.desc}</p>
                      <span className="text-[10px] text-amber-700 font-bold block mt-1">
                        Prazo estimado: {carrier.days}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-xs text-amber-800 block">
                        {carrier.price === 0 ? 'GRÁTIS' : formatBRL(carrier.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setStep('address')}
                  className="w-1/3 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-2xl"
                >
                  Voltar
                </button>
                <button
                  onClick={() => setStep('payment')}
                  className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Ir para Pagamento</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Method */}
          {step === 'payment' && (
            <div className="space-y-4">
              <h4 className="font-black text-sm text-gray-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-600" />
                Selecione a Forma de Pagamento:
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'pix', label: 'Pix Instantâneo', icon: QrCode, badge: 'Aprovação Instantânea' },
                  { id: 'card', label: 'Cartão de Crédito', icon: CreditCard, badge: 'Até 12x' },
                  { id: 'boleto', label: 'Boleto Bancário', icon: FileText, badge: '1 a 3 dias' },
                  { id: 'coins', label: 'Moedas Virtuais', icon: Coins, badge: 'NovaCoins' }
                ].map((pm) => {
                  const Icon = pm.icon;
                  return (
                    <button
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id as any)}
                      className={`p-3 rounded-2xl border-2 text-center flex flex-col items-center justify-center transition-all ${
                        paymentMethod === pm.id
                          ? 'border-amber-600 bg-amber-600 text-white font-black shadow-md'
                          : 'border-gray-200 bg-white text-gray-800 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-6 h-6 mb-1" />
                      <span className="text-xs font-bold">{pm.label}</span>
                      <span className="text-[9px] opacity-80 mt-0.5">{pm.badge}</span>
                    </button>
                  );
                })}
              </div>

              {/* Payment Details Container */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
                {paymentMethod === 'pix' && (
                  <div className="text-center space-y-2">
                    <p className="text-xs text-gray-700 font-semibold">
                      Chave Pix e QR Code serão gerados imediatamente ao confirmar o pedido.
                    </p>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-3 py-1 rounded-full inline-block">
                      ⚡ 5% de cashback extra em NovaCoins com Pix
                    </span>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">Número do Cartão:</label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        className="w-full p-2.5 border rounded-xl bg-white"
                        defaultValue="4532 •••• •••• 8890"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-bold text-gray-700 mb-1">Validade:</label>
                        <input
                          type="text"
                          placeholder="MM/AA"
                          className="w-full p-2.5 border rounded-xl bg-white"
                          defaultValue="11/29"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1">CVV:</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full p-2.5 border rounded-xl bg-white"
                          defaultValue="789"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Order total review box */}
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-1 text-xs">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span className="font-bold">{formatBRL(subtotal)}</span>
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
                <div className="flex justify-between text-gray-700">
                  <span>Frete:</span>
                  <span className="font-bold">{shippingAmount === 0 ? 'GRÁTIS' : formatBRL(shippingAmount)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-amber-900 pt-2 border-t border-amber-300">
                  <span>Total Final:</span>
                  <span>{formatBRL(totalAmount)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('shipping')}
                  className="w-1/3 py-3 bg-gray-100 text-gray-800 font-bold text-xs rounded-2xl"
                >
                  Voltar
                </button>
                <button
                  onClick={handleCreateOrder}
                  className="flex-1 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-black text-sm rounded-2xl shadow-lg transition-transform active:scale-98"
                >
                  Confirmar e Pagar {formatBRL(totalAmount)}
                </button>
              </div>

            </div>
          )}

          {/* STEP 4: Order Confirmation Success */}
          {step === 'confirmation' && createdOrder && (
            <div className="text-center space-y-4 py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-xl font-black text-gray-900">
                  Pedido Realizado com Sucesso!
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Número do Pedido: <span className="font-mono font-bold text-amber-700">{createdOrder.orderNumber}</span>
                </p>
              </div>

              {/* Payment Details info */}
              {paymentMethod === 'pix' && createdOrder.paymentDetails?.pixCopyKey && (
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-left space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
                    <QrCode className="w-4 h-4 text-amber-600" />
                    <span>Pagamento via Pix Pendente:</span>
                  </div>

                  <div className="flex justify-center">
                    <img
                      src={createdOrder.paymentDetails.pixQrCode}
                      alt="QR Code Pix"
                      className="w-36 h-36 border rounded-xl shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                      Copia e Cola Pix:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={createdOrder.paymentDetails.pixCopyKey}
                        className="flex-1 bg-white p-2 text-[10px] font-mono border rounded-xl text-gray-600 truncate"
                      />
                      <button
                        onClick={handleCopyPix}
                        className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl flex items-center gap-1 shrink-0"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isCopiedPix ? 'Copiado!' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs text-left space-y-1">
                <div className="font-bold text-gray-900 mb-1">
                  Código de Rastreamento: <span className="font-mono text-amber-700">{createdOrder.trackingCode}</span>
                </div>
                <p className="text-gray-600">
                  Acompanhe a separação na fábrica e transporte na tela de Rastreamento de Pedidos.
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3.5 bg-gray-900 hover:bg-amber-600 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md transition-colors"
              >
                Ir para Acompanhamento do Pedido
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
