import React from 'react';
import { ShoppingCart, Flame, Sparkles, Truck, Plus } from 'lucide-react';
import { Product } from '../types';
import { formatBRL } from '../lib/utils';

interface SupermarketSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: number | string, color: string, e: React.MouseEvent) => void;
}

export const SupermarketSection: React.FC<SupermarketSectionProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const supermarketProducts = products.filter((p) => p.category === 'Supermercado');

  if (supermarketProducts.length === 0) return null;

  return (
    <div className="bg-slate-900 text-white rounded-[2rem] p-6 my-4 shadow-sm border border-slate-800 relative overflow-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
            🛒 Supermercado Express & Itens Diários
          </span>
          <h2 className="text-2xl font-extrabold text-white">
            Alimentos, Bebidas, Limpeza e Cuidados Pessoais
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Receba produtos frescos e marcas locais de Minas Gerais diretamente em casa.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 relative z-10">
        {supermarketProducts.map((p) => (
          <div
            key={p.id}
            onClick={() => onSelectProduct(p)}
            className="bg-white rounded-2xl p-3 text-slate-900 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="relative aspect-square rounded-xl bg-slate-100 overflow-hidden mb-2">
              <img
                src={p.images[0]}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                Supermercado
              </span>
              <h4 className="text-xs font-bold text-slate-900 line-clamp-2 my-1 group-hover:text-emerald-700 transition-colors">
                {p.title}
              </h4>
              <div className="text-sm font-black text-emerald-600">
                {formatBRL(p.price)}
              </div>
            </div>

            <button
              onClick={(e) => onAddToCart(p, p.sizes[0] || 'Padrão', p.colors[0] || 'Padrão', e)}
              className="mt-2 py-2 bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
