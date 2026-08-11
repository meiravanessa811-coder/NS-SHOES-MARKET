import React, { useState, useEffect } from 'react';
import { Flame, Clock, ArrowRight, Zap, Factory } from 'lucide-react';
import { Product } from '../types';
import { formatBRL } from '../lib/utils';

interface FlashDealsProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const FlashDeals: React.FC<FlashDealsProps> = ({ products, onSelectProduct }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const flashItems = products.filter((p) => p.flashDeal || p.discountPercent >= 30);

  if (flashItems.length === 0) return null;

  return (
    <div className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-sm border border-slate-800 my-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
            <Flame className="w-5 h-5 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-xl tracking-tight text-white">
                Ofertas Relâmpago
              </h3>
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                Fábricas NS
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Preços de custo direto do polo calçadista
            </p>
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-4 py-2 rounded-full">
          <Clock className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold text-slate-300">Termina em:</span>
          <div className="flex items-center gap-1 font-mono font-black text-sm text-white">
            <span className="bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span>:</span>
            <span className="bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span>:</span>
            <span className="bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {flashItems.map((product) => (
          <div
            key={product.id}
            onClick={() => onSelectProduct(product)}
            className="bg-white rounded-2xl p-3 text-slate-900 cursor-pointer hover:shadow-md transition-all group relative flex flex-col justify-between"
          >
            {/* Discount Badge */}
            <span className="absolute top-5 left-5 z-10 bg-red-500 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs">
              -{product.discountPercent}%
            </span>

            {/* Image */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 mb-2">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-1 mb-1">
                <Factory className="w-3 h-3 text-indigo-600" />
                <span className="text-[10px] text-slate-500 font-semibold truncate">
                  {product.factoryName}
                </span>
              </div>

              <h4 className="text-xs font-bold text-slate-900 line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors">
                {product.title}
              </h4>

              <div className="flex items-baseline gap-1.5">
                <span className="font-black text-base text-emerald-600">
                  {formatBRL(product.price)}
                </span>
                <span className="text-[11px] text-slate-400 line-through">
                  {formatBRL(product.originalPrice)}
                </span>
              </div>

              {/* Sales Progress Bar */}
              <div className="mt-2">
                <div className="flex justify-between text-[9px] font-bold text-slate-500 mb-0.5">
                  <span>Vendidos: {product.totalSales}</span>
                  <span className="text-indigo-600">Restam {product.stock}</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full rounded-full w-[70%]" />
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
