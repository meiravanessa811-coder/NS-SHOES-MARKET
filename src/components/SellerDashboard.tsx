import React, { useState } from 'react';
import { 
  Store, Plus, Sparkles, Factory, Package, DollarSign, Eye, Edit, Trash2, 
  CheckCircle2, Tv, Tag, RefreshCw, Upload, Video
} from 'lucide-react';
import { Product, ProductCategory, Order } from '../types';
import { formatBRL } from '../lib/utils';

interface SellerDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onAdvanceOrderStatus: (orderId: string) => void;
  onOpenLiveFeed: () => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  products,
  orders,
  onAddProduct,
  onDeleteProduct,
  onAdvanceOrderStatus,
  onOpenLiveFeed
}) => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'new-product' | 'sales'>('new-product');

  // New Product Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Tênis Esportivos');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('119.90');
  const [originalPrice, setOriginalPrice] = useState('199.90');
  const [factoryName, setFactoryName] = useState('Indústria de Calçados Serrana Pro');
  const [sellerLocation, setSellerLocation] = useState('Nova Serrana - MG (Centro Calçadista)');
  const [wholesaleMin, setWholesaleMin] = useState('6');
  const [wholesalePrice, setWholesalePrice] = useState('89.90');
  const [selectedSizes, setSelectedSizes] = useState<number[]>([37, 38, 39, 40, 41, 42, 43]);
  const [colorsInput, setColorsInput] = useState('Preto/Verde, All Black, Branco');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80');
  const [videoUrl, setVideoUrl] = useState('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4');
  const [stock, setStock] = useState('100');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // AI Gemini Generator function
  const handleGenerateAiDescription = async () => {
    setIsAiGenerating(true);
    try {
      const response = await fetch('/api/ai/describe-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: title || 'Tênis Esportivo Nova Serrana',
          category,
          targetAudience: 'Esportes e uso diário',
          keyFeatures: 'Solado EVA, cabedal em malha respirável, palmilha em gel, fabricado em Nova Serrana MG',
          factoryLocation: sellerLocation
        })
      });

      const data = await response.json();
      if (data.title) setTitle(data.title);
      if (data.description) setDescription(data.description);
    } catch (err) {
      setDescription(`O produto ${title || 'calçado'} foi fabricado com os mais altos padrões do polo calçadista de Nova Serrana - MG. Cabedal respirável, solado leve de alta durabilidade e palmilha anatômica. Ideal para atacado e varejo.`);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedPrice = parseFloat(price) || 99.90;
    const parsedOriginal = parseFloat(originalPrice) || parsedPrice * 1.5;
    const parsedMinQty = parseInt(wholesaleMin) || 6;
    const parsedWholesalePrice = parseFloat(wholesalePrice) || parsedPrice * 0.75;

    const newProd: Product = {
      id: `prod-ns-${Date.now()}`,
      title,
      description: description || 'Calçado produzido em Nova Serrana - MG com material premium e excelente acabamento.',
      price: parsedPrice,
      originalPrice: parsedOriginal,
      discountPercent: Math.round(((parsedOriginal - parsedPrice) / parsedOriginal) * 100),
      rating: 5.0,
      reviewCount: 0,
      totalSales: 0,
      category,
      factoryName,
      sellerName: factoryName,
      sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      sellerLocation,
      sellerRating: 5.0,
      sellerVerified: true,
      isManufacturer: true,
      isWholesaleAvailable: true,
      wholesaleTiers: [
        { minQuantity: 1, pricePerUnit: parsedPrice },
        { minQuantity: parsedMinQty, pricePerUnit: parsedWholesalePrice }
      ],
      sizes: selectedSizes,
      colors: colorsInput.split(',').map((c) => c.trim()),
      images: [imageUrl],
      videoUrl: videoUrl || undefined,
      shippingCost: 0,
      shippingDays: 2,
      stock: parseInt(stock) || 50,
      tags: ['Nova Serrana', 'Direto da Fábrica', category]
    };

    onAddProduct(newProd);
    setActiveTab('catalog');
    // reset form
    setTitle('');
    setDescription('');
  };

  const toggleSizeSelection = (sizeNum: number) => {
    if (selectedSizes.includes(sizeNum)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== sizeNum));
    } else {
      setSelectedSizes([...selectedSizes, sizeNum].sort((a, b) => a - b));
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 my-6 shadow-sm space-y-6">
      
      {/* Seller Header Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-gray-950 flex items-center justify-center font-black">
            <Factory className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-black text-xl text-white">Painel do Vendedor & Fábrica</h2>
              <span className="bg-amber-500 text-gray-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                Polo Nova Serrana
              </span>
            </div>
            <p className="text-xs text-amber-200">
              Gerencie seus anúncios de calçados, cadastre lotes para atacado e acompanhe vendas.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenLiveFeed}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-full flex items-center gap-2 shadow-md"
          >
            <Tv className="w-4 h-4 animate-pulse" />
            <span>Iniciar Live de Lançamento</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
        <button
          onClick={() => setActiveTab('new-product')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
            activeTab === 'new-product'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Postar Novo Calçado / Produto</span>
        </button>

        <button
          onClick={() => setActiveTab('catalog')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
            activeTab === 'catalog'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Meus Anúncios ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('sales')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
            activeTab === 'sales'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Vendas & Pedidos Recebidos ({orders.length})</span>
        </button>
      </div>

      {/* TAB 1: New Product Form */}
      {activeTab === 'new-product' && (
        <form onSubmit={handleCreateProduct} className="space-y-6 max-w-3xl">
          
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-gray-900">
              Anunciar Novo Modelo para Venda no Marketplace
            </h3>

            <button
              type="button"
              onClick={handleGenerateAiDescription}
              disabled={isAiGenerating}
              className="px-3.5 py-1.5 bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-700 hover:to-amber-700 text-white text-xs font-extrabold rounded-full flex items-center gap-1.5 shadow-xs transition-transform active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              <span>{isAiGenerating ? 'Gerando com IA...' : '⚡ Gerar Título & Descrição com IA Gemini'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            
            <div className="space-y-1">
              <label className="font-bold text-gray-700">Nome do Modelo / Produto:</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Tênis Runner Ultra Pro Nova Serrana"
                required
                className="w-full p-2.5 border rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700">Categoria:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full p-2.5 border rounded-xl bg-gray-50 focus:bg-white"
              >
                <option value="Tênis Esportivos">Tênis Esportivos</option>
                <option value="Botas & Coturnos">Botas & Coturnos</option>
                <option value="Sandálias & Saltos">Sandálias & Saltos</option>
                <option value="Sapatos Sociais">Sapatos Sociais</option>
                <option value="Atacado Nova Serrana">Atacado Nova Serrana (Kit Lojista)</option>
                <option value="Supermercado">Supermercado</option>
                <option value="Eletrônicos & Tech">Eletrônicos & Tech</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700">Preço Varejo (R$):</label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-gray-50"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700">Preço Original / Risca (R$):</label>
              <input
                type="number"
                step="0.01"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-gray-50"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700">Qtd Mínima Atacado (Lote):</label>
              <input
                type="number"
                value={wholesaleMin}
                onChange={(e) => setWholesaleMin(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-gray-50"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700">Preço Unitário Atacado (R$):</label>
              <input
                type="number"
                step="0.01"
                value={wholesalePrice}
                onChange={(e) => setWholesalePrice(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-gray-50"
              />
            </div>

          </div>

          {/* Sizes Checkboxes */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">
              Selecione a Numeração Produzida na Fábrica:
            </label>
            <div className="flex flex-wrap gap-2">
              {[34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44].map((sz) => {
                const isSelected = selectedSizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSizeSelection(sz)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                      isSelected
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-gray-100 text-gray-700 border-gray-200'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Media Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-gray-700">URL da Imagem Principal:</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-gray-50"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-gray-700">URL do Vídeo Demonstrativo (Opcional):</label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full p-2.5 border rounded-xl bg-gray-50"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1 text-xs">
            <label className="font-bold text-gray-700">Descrição Comercial:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full p-3 border rounded-2xl bg-gray-50 focus:bg-white"
              placeholder="Descreva detalhes de conforto, solado, tecido e durabilidade..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-black text-sm rounded-2xl shadow-md transition-transform active:scale-98"
          >
            Publicar Anúncio no Marketplace NovaSerrana
          </button>

        </form>
      )}

      {/* TAB 2: Catalog list */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 flex items-center gap-3">
                <img src={p.images[0]} alt={p.title} className="w-16 h-16 rounded-xl object-cover border" referrerPolicy="no-referrer" />
                <div className="flex-1 min-w-0 text-xs">
                  <h4 className="font-bold text-gray-900 truncate">{p.title}</h4>
                  <div className="text-amber-700 font-black">{formatBRL(p.price)}</div>
                  <span className="text-[10px] text-gray-500">Estoque: {p.stock} un</span>
                </div>
                <button
                  onClick={() => onDeleteProduct(p.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Excluir Anúncio"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Sales Orders */}
      {activeTab === 'sales' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-8">
              Nenhum pedido de venda registrado até o momento.
            </p>
          ) : (
            orders.map((ord) => (
              <div key={ord.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono font-bold text-gray-900">{ord.orderNumber}</span>
                  <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {ord.status}
                  </span>
                </div>

                <div className="text-xs text-gray-700">
                  Cliente: <strong className="text-gray-900">{ord.shippingAddress.fullName}</strong> • Valor: <strong className="text-amber-700">{formatBRL(ord.totalAmount)}</strong>
                </div>

                <div className="flex justify-end gap-2 pt-1 border-t">
                  <button
                    onClick={() => onAdvanceOrderStatus(ord.id)}
                    className="px-3 py-1.5 bg-amber-600 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    Avançar Etapa do Pedido
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
};
