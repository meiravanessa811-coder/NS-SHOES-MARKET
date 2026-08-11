import React, { useState } from 'react';
import { X, Send, Store, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { ChatConversation, Product } from '../types';

interface SellerChatModalProps {
  chat: ChatConversation;
  onClose: () => void;
  onSendMessage: (text: string) => void;
  activeProduct?: Product;
}

export const SellerChatModal: React.FC<SellerChatModalProps> = ({
  chat,
  onClose,
  onSendMessage,
  activeProduct
}) => {
  const [inputText, setInputText] = useState('');

  const QUICK_PROMPTS = [
    'Tem pronta entrega no tamanho 38?',
    'Qual o desconto para compra no Atacado (acima de 12 pares)?',
    'Vocês fabricam em Nova Serrana - MG?',
    'Qual o prazo de envio após a confirmação do Pix?'
  ];

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleQuickPromptClick = (prompt: string) => {
    onSendMessage(prompt);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh] animate-in fade-in zoom-in duration-200">
        
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-amber-700 to-amber-800 text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <img
              src={chat.sellerAvatar}
              alt={chat.sellerName}
              className="w-10 h-10 rounded-full object-cover border-2 border-amber-300"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-1">
                <h3 className="font-extrabold text-sm">{chat.sellerName}</h3>
                <ShieldCheck className="w-4 h-4 text-amber-300" />
              </div>
              <p className="text-[10px] text-amber-200">
                {chat.factoryName} • Nova Serrana, MG
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-full transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Snippet if viewing a product */}
        {activeProduct && (
          <div className="bg-amber-50 p-2.5 border-b border-amber-200 flex items-center gap-3">
            <img
              src={activeProduct.images[0]}
              alt={activeProduct.title}
              className="w-12 h-12 rounded-xl object-cover border"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold">
                Produto em Dúvida
              </span>
              <h4 className="text-xs font-bold text-gray-900 truncate">
                {activeProduct.title}
              </h4>
              <span className="text-xs font-black text-amber-700">
                R$ {activeProduct.price.toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          <div className="text-center my-2">
            <span className="text-[10px] font-bold text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-200">
              Atendimento Direto da Fábrica
            </span>
          </div>

          {chat.messages.map((msg) => {
            const isBuyer = msg.sender === 'buyer';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isBuyer ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs shadow-xs ${
                    isBuyer
                      ? 'bg-amber-600 text-white rounded-br-none'
                      : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <span
                    className={`text-[9px] block text-right mt-1 font-semibold ${
                      isBuyer ? 'text-amber-200' : 'text-gray-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Prompts Chip Carousel */}
        <div className="p-2 bg-white border-t border-gray-200 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
          {QUICK_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickPromptClick(prompt)}
              className="text-[11px] font-medium bg-amber-50 hover:bg-amber-100 text-amber-900 px-3 py-1 rounded-full border border-amber-200 transition-colors shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Digite sua mensagem para o fabricante..."
            className="flex-1 px-4 py-2 text-xs border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="submit"
            className="p-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-full transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
