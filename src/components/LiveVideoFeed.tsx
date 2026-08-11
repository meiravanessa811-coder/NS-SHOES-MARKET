import React, { useState } from 'react';
import { X, Heart, MessageCircle, Share2, ShoppingBag, Eye, Send, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { LiveStream, Product } from '../types';
import { formatBRL } from '../lib/utils';

interface LiveVideoFeedProps {
  lives: LiveStream[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const LiveVideoFeed: React.FC<LiveVideoFeedProps> = ({
  lives,
  onClose,
  onSelectProduct
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [likes, setLikes] = useState(lives[0]?.likes || 5400);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<string[]>([
    'Tênis muito leve mesmo! Já garanti o meu.',
    'Enviam para São Paulo capital?',
    'Esse solado em EVA dura bastante?',
    'Fábrica de Nova Serrana top demais!!'
  ]);
  const [newComment, setNewComment] = useState('');

  const currentLive = lives[activeIndex] || lives[0];

  const handleLike = () => {
    if (!hasLiked) {
      setLikes((l) => l + 1);
      setHasLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments((prev) => [...prev, newComment]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 sm:p-4">
      <div className="relative w-full max-w-md h-full sm:h-[85vh] bg-gray-950 sm:rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xl">
        
        {/* Top Header Overlay */}
        <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={currentLive.sellerAvatar}
              alt={currentLive.sellerName}
              className="w-10 h-10 rounded-full object-cover border-2 border-red-500"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-white text-xs font-black">{currentLive.sellerName}</h3>
                {currentLive.isLive && (
                  <span className="bg-red-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                    AO VIVO
                  </span>
                )}
              </div>
              <p className="text-[10px] text-gray-300 font-medium">
                {currentLive.factoryName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 bg-black/50 px-2.5 py-1 rounded-full text-xs text-white font-bold backdrop-blur-xs">
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentLive.viewerCount}</span>
            </span>

            <button
              onClick={onClose}
              className="p-1.5 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player background */}
        <div className="relative w-full h-full flex items-center justify-center bg-gray-900 overflow-hidden">
          <video
            src={currentLive.streamUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
        </div>

        {/* Right Action Icons (TikTok style) */}
        <div className="absolute right-3 bottom-32 z-20 flex flex-col items-center gap-4 text-white">
          <button
            onClick={handleLike}
            className="flex flex-col items-center group"
          >
            <div className={`p-3 rounded-full backdrop-blur-md transition-transform group-active:scale-125 ${
              hasLiked ? 'bg-red-600 text-white' : 'bg-black/40 text-white'
            }`}>
              <Heart className={`w-6 h-6 ${hasLiked ? 'fill-white' : ''}`} />
            </div>
            <span className="text-[10px] font-extrabold mt-1">{likes}</span>
          </button>

          <div className="flex flex-col items-center">
            <div className="p-3 bg-black/40 rounded-full backdrop-blur-md">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-extrabold mt-1">{comments.length}</span>
          </div>

          <button className="p-3 bg-black/40 rounded-full backdrop-blur-md">
            <Share2 className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Pinned Product & Comments Overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 space-y-3">
          
          {/* Live Title */}
          <div className="pr-16">
            <h4 className="text-sm font-black text-white leading-tight drop-shadow-md">
              {currentLive.title}
            </h4>
          </div>

          {/* Comments Stream */}
          <div className="h-24 overflow-y-auto space-y-1.5 scrollbar-none pr-16 text-xs text-white">
            {comments.slice(-4).map((c, idx) => (
              <div key={idx} className="bg-black/50 px-2.5 py-1 rounded-lg backdrop-blur-xs w-max max-w-[90%]">
                <span className="text-amber-300 font-bold mr-1">Comprador:</span>
                <span className="text-gray-100">{c}</span>
              </div>
            ))}
          </div>

          {/* Pinned Product Tray */}
          {currentLive.pinnedProduct && (
            <div
              onClick={() => {
                onClose();
                onSelectProduct(currentLive.pinnedProduct);
              }}
              className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between gap-3 shadow-xl cursor-pointer hover:scale-[1.02] transition-transform border border-amber-400"
            >
              <img
                src={currentLive.pinnedProduct.images[0]}
                alt={currentLive.pinnedProduct.title}
                className="w-12 h-12 rounded-xl object-cover border"
                referrerPolicy="no-referrer"
              />

              <div className="flex-1 min-w-0">
                <span className="bg-red-600 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded uppercase">
                  ⚡ Oferta da Live
                </span>
                <h5 className="text-xs font-bold text-gray-900 truncate">
                  {currentLive.pinnedProduct.title}
                </h5>
                <span className="text-xs font-black text-amber-700">
                  {formatBRL(currentLive.pinnedProduct.price)}
                </span>
              </div>

              <button className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl shadow-xs shrink-0">
                Comprar
              </button>
            </div>
          )}

          {/* Comment Input */}
          <form onSubmit={handleAddComment} className="flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Pergunte ao vivo sobre o produto..."
              className="flex-1 bg-black/60 text-white placeholder-gray-400 px-4 py-2 rounded-full text-xs outline-none border border-white/20 focus:border-amber-400"
            />
            <button type="submit" className="p-2 bg-amber-600 text-white rounded-full">
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
