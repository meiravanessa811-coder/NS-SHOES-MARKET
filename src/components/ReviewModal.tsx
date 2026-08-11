import React, { useState } from 'react';
import { X, Star, Camera, Coins, CheckCircle2, Sparkles } from 'lucide-react';
import { Order, Review } from '../types';

interface ReviewModalProps {
  order: Order;
  onClose: () => void;
  onSubmitReview: (review: Review) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  order,
  onClose,
  onSubmitReview
}) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hasUploadedPhoto, setHasUploadedPhoto] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const product = order.items[0]?.product;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userName: order.shippingAddress.fullName || 'Cliente NovaSerrana',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      rating,
      comment: comment || 'Excelente produto, recebido no prazo diretamente de Nova Serrana!',
      images: hasUploadedPhoto ? [product.images[0]] : undefined,
      date: new Date().toLocaleDateString('pt-BR'),
      sizePurchased: order.items[0]?.selectedSize,
      colorPurchased: order.items[0]?.selectedColor,
      verifiedPurchase: true
    };

    setIsSubmitted(true);
    setTimeout(() => {
      onSubmitReview(newReview);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden p-6 relative animate-in zoom-in duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-full text-gray-500"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-center">
            
            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto">
              <Star className="w-6 h-6 fill-amber-500" />
            </div>

            <div>
              <h3 className="font-extrabold text-gray-900 text-base">Avaliar Produto</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {product?.title}
              </p>
            </div>

            {/* Stars Selector */}
            <div className="flex items-center justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-8 h-8 ${
                      (hoverRating || rating) >= star
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Comment Textarea */}
            <div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                placeholder="Conte o que achou do conforto, tamanho, material e qualidade..."
                className="w-full p-3 text-xs border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Upload Photo simulator */}
            <div
              onClick={() => setHasUploadedPhoto(!hasUploadedPhoto)}
              className={`p-3 rounded-2xl border-2 border-dashed cursor-pointer text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
                hasUploadedPhoto
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                  : 'border-gray-300 hover:border-amber-500 text-gray-600'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{hasUploadedPhoto ? 'Foto Anexada (+20 Moedas bônus)' : 'Anexar Foto da Compra'}</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md transition-transform active:scale-98"
            >
              Publicar Avaliação & Receber 50 NovaCoins
            </button>

          </form>
        ) : (
          <div className="text-center py-8 space-y-3">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="font-black text-xl text-gray-900">Avaliação Enviada!</h3>
            <p className="text-xs text-gray-600">
              Você ganhou <strong className="text-amber-700 font-extrabold">+50 NovaCoins</strong> por ajudar a comunidade de compradores de Nova Serrana.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
