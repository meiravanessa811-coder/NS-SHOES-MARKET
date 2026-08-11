import React from 'react';
import { 
  Truck, CheckCircle2, Package, MapPin, Clock, ArrowRight, ShieldCheck, Star, Sparkles, RefreshCw
} from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { formatBRL, getOrderStatusLabel, getOrderStatusBadgeClass } from '../lib/utils';

interface OrderTrackingViewProps {
  orders: Order[];
  onAdvanceOrderStatus: (orderId: string) => void;
  onOpenReviewModal: (order: Order) => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  orders,
  onAdvanceOrderStatus,
  onOpenReviewModal
}) => {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center border border-gray-200 my-6 shadow-xs">
        <Package className="w-12 h-12 text-amber-500 mx-auto mb-3" />
        <h3 className="font-extrabold text-gray-900 text-base">Nenhum pedido realizado ainda</h3>
        <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
          Faça sua primeira compra de calçados das fábricas de Nova Serrana para acompanhar aqui em tempo real.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 my-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-gray-900">
            Acompanhamento de Pedidos ({orders.length})
          </h2>
          <p className="text-xs text-gray-500">
            Rastreamento de envios diretamente do polo calçadista de Nova Serrana - MG
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:border-amber-300 transition-all p-5 space-y-5"
          >
            {/* Header info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 border-b border-gray-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-gray-900">
                    {order.orderNumber}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${getOrderStatusBadgeClass(order.status)}`}>
                    {getOrderStatusLabel(order.status)}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Vendedor: <span className="font-bold text-gray-800">{order.sellerName}</span> • Realizado em {order.createdAt}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-gray-500">Código de Rastreio:</span>
                <span className="font-mono font-bold text-amber-700 block text-xs">
                  {order.trackingCode}
                </span>
              </div>
            </div>

            {/* Step-by-step Status Timeline */}
            <div className="py-2">
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center">
                {order.history.map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-all ${
                      step.completed
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-400 border border-gray-300'
                    }`}>
                      {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span className={`text-[10px] font-extrabold leading-tight ${
                      step.completed ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {step.statusLabel}
                    </span>
                    <span className="text-[9px] text-gray-400 mt-0.5 font-mono">
                      {step.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Purchased Items List */}
            <div className="bg-gray-50 rounded-2xl p-3.5 space-y-2 border border-gray-100">
              <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block">
                Itens da Encomenda:
              </span>

              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-12 h-12 rounded-xl object-cover border"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <h4 className="font-bold text-gray-900 truncate">{item.product.title}</h4>
                    <p className="text-gray-500 text-[10px]">
                      Tamanho: {item.selectedSize} • Cor: {item.selectedColor} • Qtd: {item.quantity}
                    </p>
                  </div>
                  <span className="font-black text-amber-700 text-xs">
                    {formatBRL(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Action buttons: Simulator + Review */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              
              <div className="text-xs text-gray-600 font-medium flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-600" />
                <span>Previsão de Entrega: <strong className="text-gray-900">{order.estimatedDeliveryDate}</strong></span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                
                {/* Fast-forward simulation button for testing */}
                {order.status !== 'delivered' && (
                  <button
                    onClick={() => onAdvanceOrderStatus(order.id)}
                    className="flex-1 sm:flex-initial px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-amber-300"
                    title="Simulador de Rastreamento (Modo Dev)"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-amber-700" />
                    <span>Avançar Etapa (Simulador)</span>
                  </button>
                )}

                {/* Review Button */}
                {order.status === 'delivered' && !order.reviewed && (
                  <button
                    onClick={() => onOpenReviewModal(order)}
                    className="flex-1 sm:flex-initial px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Star className="w-3.5 h-3.5 fill-white" />
                    <span>Avaliar Produto & Ganhar 50 Moedas</span>
                  </button>
                )}

              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
