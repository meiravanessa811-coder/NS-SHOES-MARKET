import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Tag, Factory, Truck, Flame, Sparkles } from 'lucide-react';
import { GENERATED_BANNER } from '../data/mockData';

interface BannerCarouselProps {
  onSelectBannerCategory: (cat: string) => void;
}

const BANNERS = [
  {
    id: 1,
    title: 'Festival de Calçados Nova Serrana',
    subtitle: 'Direto do Maior Polo Calçadista de Minas Gerais',
    description: 'Tênis esportivos, botas em couro e sandálias com até 50% de desconto direto de fábrica.',
    image: GENERATED_BANNER,
    buttonText: 'Explorar Calçados',
    categoryTarget: 'Tênis Esportivos',
    badge: '🏭 Preço de Fábrica'
  },
  {
    id: 2,
    title: 'Kits de Atacado para Lojistas & Revendedores',
    subtitle: 'Compre Lotes com Grade Fechada e Alta Margem',
    description: 'Atende revendedores do Brasil inteiro. Descontos progressivos a partir de 6 e 12 pares.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1200&auto=format&fit=crop&q=80',
    buttonText: 'Ver Lotes de Atacado',
    categoryTarget: 'Atacado Nova Serrana',
    badge: '📦 Atacado Lojista'
  },
  {
    id: 3,
    title: 'Supermercado & Consumo Diário',
    subtitle: 'Cafés de Minas, Alimentos e Produtos de Limpeza',
    description: 'Receba os melhores itens da região com entrega rápida no seu endereço.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=80',
    buttonText: 'Ir para Supermercado',
    categoryTarget: 'Supermercado',
    badge: '🛒 Supermercado Express'
  }
];

export const BannerCarousel: React.FC<BannerCarouselProps> = ({ onSelectBannerCategory }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentBanner = BANNERS[currentIndex];

  return (
    <div className="relative bg-indigo-900 text-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-200/80 my-2">
      <div className="relative h-64 md:h-80 w-full flex items-center">
        {/* Background Image with Gradient Overlay */}
        <img
          src={currentBanner.image}
          alt={currentBanner.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35 transition-all duration-700 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />

        {/* Content Box */}
        <div className="relative z-10 max-w-2xl px-6 md:px-12 py-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-extrabold bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 uppercase tracking-wider mb-3 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            {currentBanner.badge}
          </span>

          <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight mb-2 tracking-tight">
            {currentBanner.title}
          </h2>

          <p className="text-indigo-200 font-medium text-sm md:text-base mb-2">
            {currentBanner.subtitle}
          </p>

          <p className="text-slate-300 text-xs md:text-sm line-clamp-2 mb-6 max-w-lg">
            {currentBanner.description}
          </p>

          <button
            onClick={() => onSelectBannerCategory(currentBanner.categoryTarget)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 font-extrabold rounded-full text-sm transition-all transform hover:scale-105 shadow-md"
          >
            <span>{currentBanner.buttonText}</span>
            <Tag className="w-4 h-4 text-indigo-600" />
          </button>
        </div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % BANNERS.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 right-6 flex items-center gap-2">
        {BANNERS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              currentIndex === idx ? 'w-6 bg-indigo-500' : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
