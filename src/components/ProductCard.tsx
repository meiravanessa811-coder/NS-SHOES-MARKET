import React from 'react';
import { Star, Truck, Factory, ShieldCheck, ShoppingCart, Tag, MapPin } from 'lucide-react';
import { Product } from '../types';
import { formatBRL } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: number | string, color: string, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart
}) => {
  const defaultSize = product.sizes[0] || 38;
  const defaultColor = product.colors[0] || 'Padrão';

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="bg-white rounded-[2rem] border border-slate-200/80 p-4 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
    >
      {/* Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-1 items-start">
        {product.discountPercent > 0 && (
          <span className="bg-red-500 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs">
            -{product.discountPercent}%
          </span>
        )}
        {product.isManufacturer && (
          <span className="bg-indigo-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
            <Factory className="w-3 h-3" />
            <span>Fábrica NS</span>
          </span>
        )}
      </div>

      {/* Product Image */}
      <div className="relative aspect-square bg-slate-100 rounded-2xl overflow-hidden mb-3">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Free shipping badge overlay */}
        {product.shippingCost === 0 && (
          <div className="absolute bottom-2 left-2 bg-emerald-600/90 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Truck className="w-3 h-3" />
            <span>Frete Grátis</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Factory / Seller */}
          <div className="flex items-center gap-1 text-slate-500 text-[11px] font-medium truncate mb-1">
            <MapPin className="w-3 h-3 text-indigo-600 shrink-0" />
            <span className="truncate">{product.sellerLocation}</span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h3>

          {/* Wholesale notice if available */}
          {product.isWholesaleAvailable && product.wholesaleTiers && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-1.5 mt-2 text-[10px] text-indigo-900 flex items-center justify-between font-medium">
              <span>Atacado ({product.wholesaleTiers[product.wholesaleTiers.length - 1].minQuantity}+ un):</span>
              <span className="font-black text-indigo-700">
                {formatBRL(product.wholesaleTiers[product.wholesaleTiers.length - 1].pricePerUnit)}/un
              </span>
            </div>
          )}

          {/* Rating & Sales */}
          <div className="flex items-center gap-2 mt-2 text-[11px]">
            <div className="flex items-center text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-0.5" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 font-medium">{product.totalSales} vendidos</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-base sm:text-lg font-black text-emerald-600">
                {formatBRL(product.price)}
              </span>
            </div>
            {product.originalPrice > product.price && (
              <span className="text-[10px] text-slate-400 line-through block">
                {formatBRL(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            onClick={(e) => onAddToCart(product, defaultSize, defaultColor, e)}
            className="p-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl transition-all shadow-xs active:scale-95 flex items-center justify-center group-hover:bg-indigo-600"
            title="Adicionar ao carrinho"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
