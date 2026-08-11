import { OrderStatus } from '../types';

export function formatBRL(amount: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('pt-BR').format(num);
}

export function getOrderStatusLabel(status: OrderStatus): string {
  switch (status) {
    case 'payment_confirmed': return 'Pagamento Aprovado';
    case 'in_preparation': return 'Em Separação na Fábrica';
    case 'shipped': return 'Despachado';
    case 'in_transit': return 'Em Trânsito';
    case 'out_for_delivery': return 'Saiu para Entrega';
    case 'delivered': return 'Entregue';
    case 'cancelled': return 'Cancelado';
    default: return 'Processando';
  }
}

export function getOrderStatusBadgeClass(status: OrderStatus): string {
  switch (status) {
    case 'payment_confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'in_preparation': return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'shipped': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    case 'in_transit': return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'out_for_delivery': return 'bg-emerald-100 text-emerald-800 border-emerald-200 animate-pulse';
    case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
    case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function calculateWholesalePrice(
  retailPrice: number,
  wholesaleTiers: { minQuantity: number; pricePerUnit: number }[] | undefined,
  quantity: number
): number {
  if (!wholesaleTiers || wholesaleTiers.length === 0) return retailPrice;
  
  // Sort tiers by minQuantity descending
  const sorted = [...wholesaleTiers].sort((a, b) => b.minQuantity - a.minQuantity);
  for (const tier of sorted) {
    if (quantity >= tier.minQuantity) {
      return tier.pricePerUnit;
    }
  }
  return retailPrice;
}

export function generateOrderNumber(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `NS-2026-${random}`;
}

export function generateTrackingCode(): string {
  const randNum = Math.floor(10000000 + Math.random() * 90000000);
  return `NS-BR-${randNum}`;
}
