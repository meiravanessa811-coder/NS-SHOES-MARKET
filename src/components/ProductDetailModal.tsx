import React, { useState } from 'react';
import { 
  X, Star, Truck, ShieldCheck, Factory, MessageSquare, ShoppingCart, 
  CreditCard, Play, RotateCcw, MapPin, Check, Plus, Minus, Tag, ThumbsUp
} from 'lucide-react';
import { Product } from '../types';
import { formatBRL, calculateWholesalePrice } from '../lib/utils';
import { INITIAL_REVIEWS } from '../data/mockData';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: number | string, color: string, qty: number) => void;
  onBuyNow: (product: Product, size: number | string, color: string, qty: number) => void;
  onOpenChatWithSeller: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onOpenChatWithSeller
}) => {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState<number | string>(product.sizes[0] || 38);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Padrão');
  const [quantity, setQuantity] = useState(1);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [zipCode, setZipCode] = useState('');
  const [shippingCalculated, setShippingCalculated] = useState(false);

  // Calculate actual unit price based on wholesale tiers and quantity
  const currentUnitPrice = calculateWholesalePrice(product.price, product.wholesaleTiers, quantity);
  const totalPrice = currentUnitPrice * quantity;

  const productReviews = INITIAL_REVIEWS.filter((r) => r.productId === product.id || product.id.startsWith('prod-ns-001'));

  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setShippingCalculated(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col relative animate-in fade-in zoom-in duration-200">
        
        {/* Header Close */}
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onClose}
            className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors shadow-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            
            {/* Left Column: Gallery & Video */}
            <div className="space-y-4">
              
              {/* Main Media Viewer */}
              <div className="relative aspect-square rounded-2xl bg-gray-100 overflow-hidden border border-gray-200">
                {isPlayingVideo && product.videoUrl ? (
                  <video
                    src={product.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={selectedImage}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Video Demo Button if available */}
                {product.videoUrl && !isPlayingVideo && (
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-600/90 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                    title="Assistir Vídeo Demonstrativo"
                  >
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </button>
                )}

                {product.isManufacturer && (
                  <div className="absolute top-3 left-3 bg-amber-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
                    <Factory className="w-3.5 h-3.5" />
                    <span>Direto da Fábrica NS</span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedImage(img);
                      setIsPlayingVideo(false);
                    }}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === img && !isPlayingVideo
                        ? 'border-amber-600 ring-2 ring-amber-200 scale-105'
                        : 'border-gray-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}

                {product.videoUrl && (
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className={`w-16 h-16 rounded-xl bg-gray-900 text-amber-400 flex flex-col items-center justify-center shrink-0 border-2 transition-all ${
                      isPlayingVideo ? 'border-amber-500 ring-2 ring-amber-200' : 'border-gray-700'
                    }`}
                  >
                    <Play className="w-5 h-5 fill-amber-400" />
                    <span className="text-[9px] font-bold">VÍDEO</span>
                  </button>
                )}
              </div>

              {/* Seller Guarantee Box */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-950 text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-900">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>Garantia de Compra Protegida NovaSerrana</span>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  Receba exatamente o produto pedido com nota fiscal direta do fabricante ou devolvemos 100% do seu dinheiro.
                </p>
              </div>

            </div>

            {/* Right Column: Product Specs & Buy Controls */}
            <div className="space-y-6">
              
              {/* Title & Seller Info */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>{product.sellerLocation}</span>
                  <span>•</span>
                  <span className="text-amber-700 font-bold">{product.sellerName}</span>
                </div>

                <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight mb-2">
                  {product.title}
                </h1>

                {/* Stars and Sales */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center text-amber-500 font-extrabold">
                    <Star className="w-4 h-4 fill-amber-400 mr-1" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-gray-400 font-normal ml-1">({product.reviewCount} avaliações)</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <span className="text-gray-600 font-medium">{product.totalSales} vendidos</span>
                </div>
              </div>

              {/* Price Display */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl sm:text-3xl font-black text-amber-700">
                    {formatBRL(currentUnitPrice)}
                  </span>
                  {product.originalPrice > currentUnitPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {formatBRL(product.originalPrice)}
                    </span>
                  )}
                  {product.discountPercent > 0 && (
                    <span className="bg-red-600 text-white font-extrabold text-xs px-2 py-0.5 rounded-md ml-auto">
                      {product.discountPercent}% OFF
                    </span>
                  )}
                </div>

                {/* Wholesale Tier Pricing Table */}
                {product.isWholesaleAvailable && product.wholesaleTiers && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-900 mb-2">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5 text-amber-600" />
                        Tabela de Preços Atacado (Desconto por Quantidade):
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {product.wholesaleTiers.map((tier, idx) => {
                        const isCurrentTier = quantity >= tier.minQuantity;
                        return (
                          <div
                            key={idx}
                            className={`p-2 rounded-xl text-center border text-xs transition-all ${
                              isCurrentTier
                                ? 'bg-amber-600 text-white border-amber-600 font-black shadow-xs'
                                : 'bg-white text-gray-700 border-gray-200'
                            }`}
                          >
                            <div className="text-[10px] opacity-90">{tier.minQuantity}+ un</div>
                            <div className="font-bold">{formatBRL(tier.pricePerUnit)}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-gray-900">
                    Selecione a Numeração (BR):
                  </label>
                  <span className="text-xs text-amber-700 font-medium cursor-pointer hover:underline">
                    Guia de tamanhos
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        selectedSize === size
                          ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                          : 'bg-white text-gray-800 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div>
                <label className="block text-xs font-bold text-gray-900 mb-2">
                  Selecione a Cor / Modelo:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                        selectedColor === color
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Counter */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-bold text-gray-900">Quantidade:</span>
                <div className="flex items-center border border-gray-300 rounded-full overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 hover:bg-gray-200 text-gray-700 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-black text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="p-2 hover:bg-gray-200 text-gray-700 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Shipping Estimator */}
              <div className="pt-3 border-t border-gray-200">
                <form onSubmit={handleCalculateShipping} className="flex gap-2">
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Calcular Frete (CEP ex: 35519-000)"
                    className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold rounded-xl transition-colors"
                  >
                    Calcular
                  </button>
                </form>
                {shippingCalculated && (
                  <div className="mt-2 text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                    <Truck className="w-4 h-4" />
                    <span>
                      {product.shippingCost === 0 ? 'Frete GRÁTIS' : formatBRL(product.shippingCost)} para Nova Serrana/MG • Chega em {product.shippingDays} dias úteis
                    </span>
                  </div>
                )}
              </div>

              {/* Primary Action Buttons */}
              <div className="space-y-2 pt-2">
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onAddToCart(product, selectedSize, selectedColor, quantity)}
                    className="w-full py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 font-black rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors border border-amber-300"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Adicionar ao Carrinho</span>
                  </button>

                  <button
                    onClick={() => onBuyNow(product, selectedSize, selectedColor, quantity)}
                    className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-black rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-md"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Comprar Agora</span>
                  </button>
                </div>

                {/* Chat with Seller Button */}
                <button
                  onClick={() => onOpenChatWithSeller(product)}
                  className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors border border-gray-300"
                >
                  <MessageSquare className="w-4 h-4 text-amber-600" />
                  <span>Conversar diretamente com a Fábrica / Vendedor</span>
                </button>

              </div>

            </div>

          </div>

          {/* Description Section */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-base font-extrabold text-gray-900 mb-3">
              Descrição Detalhada do Produto:
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Customer Reviews Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-gray-900">
                Avaliações de Clientes ({productReviews.length}):
              </h3>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating.toFixed(1)} / 5.0</span>
              </div>
            </div>

            <div className="space-y-4">
              {productReviews.map((rev) => (
                <div key={rev.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={rev.userAvatar} alt={rev.userName} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <div className="font-bold text-xs text-gray-900">{rev.userName}</div>
                        <div className="text-[10px] text-gray-500">
                          Tamanho {rev.sizePurchased} • {rev.colorPurchased} • {rev.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-gray-700">{rev.comment}</p>

                  {rev.images && rev.images.length > 0 && (
                    <div className="flex gap-2 pt-1">
                      {rev.images.map((img, i) => (
                        <img key={i} src={img} alt="review" className="w-16 h-16 rounded-lg object-cover border" referrerPolicy="no-referrer" />
                      ))}
                    </div>
                  )}

                  {rev.sellerReply && (
                    <div className="bg-amber-100/60 p-2.5 rounded-xl text-[11px] text-amber-950 border-l-2 border-amber-600 mt-2">
                      <span className="font-bold block text-amber-900">Resposta da Fábrica:</span>
                      {rev.sellerReply}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
