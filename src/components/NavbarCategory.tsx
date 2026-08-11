import React from 'react';
import { 
  Footprints, Flame, Sparkles, ShoppingCart, Tv, Package, ShieldAlert, Cpu, Shirt, Layers
} from 'lucide-react';
import { ProductCategory } from '../types';

interface NavbarCategoryProps {
  selectedCategory: ProductCategory | 'Todas';
  onCategorySelect: (category: ProductCategory | 'Todas') => void;
  onOpenLiveFeed: () => void;
}

const CATEGORY_ITEMS: { label: ProductCategory | 'Todas'; icon: React.FC<{ className?: string }>; badge?: string }[] = [
  { label: 'Todas', icon: Layers },
  { label: 'Tênis Esportivos', icon: Footprints, badge: 'Popular' },
  { label: 'Botas & Coturnos', icon: Footprints, badge: 'Couro' },
  { label: 'Atacado Nova Serrana', icon: Package, badge: 'Kit Lojista' },
  { label: 'Sandálias & Saltos', icon: Footprints },
  { label: 'Sapatos Sociais', icon: Footprints },
  { label: 'Supermercado', icon: ShoppingCart, badge: 'Express' },
  { label: 'Eletrônicos & Tech', icon: Cpu },
  { label: 'Moda & Acessórios', icon: Shirt },
];

export const NavbarCategory: React.FC<NavbarCategoryProps> = ({
  selectedCategory,
  onCategorySelect,
  onOpenLiveFeed,
}) => {
  return (
    <div className="bg-white border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
        
        <div className="flex items-center gap-2 py-1 min-w-max">
          {CATEGORY_ITEMS.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedCategory === item.label;

            return (
              <button
                key={item.label}
                onClick={() => onCategorySelect(item.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100/80 hover:bg-slate-200/80 text-slate-700 border border-slate-200/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wide ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-100 text-indigo-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Reels Launcher button */}
        <div className="pl-3 border-l border-slate-200 flex items-center shrink-0">
          <button
            onClick={onOpenLiveFeed}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-2xl shadow-sm transition-transform hover:scale-105"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>Vídeos & Lives</span>
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse ml-0.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
