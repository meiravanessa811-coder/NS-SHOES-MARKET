import React, { useState } from 'react';
import { 
  Code, Terminal, RefreshCcw, FastForward, Coins, Plus, Trash2, Bug, CheckCircle2, AlertCircle, Wrench
} from 'lucide-react';
import { DevLog, Order } from '../types';

interface DevModePanelProps {
  orders: Order[];
  onAdvanceOrderStatus: (orderId: string) => void;
  onAddCoins: (amount: number) => void;
  onResetData: () => void;
  onLoadSampleData?: () => void;
  logs: DevLog[];
}

export const DevModePanel: React.FC<DevModePanelProps> = ({
  orders,
  onAdvanceOrderStatus,
  onAddCoins,
  onResetData,
  onLoadSampleData,
  logs
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'simulator' | 'wallet' | 'logs'>('simulator');

  return (
    <div className="bg-slate-950 text-slate-100 rounded-3xl border border-slate-800 p-6 my-6 shadow-2xl space-y-6">
      
      {/* Dev Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
            <Code className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-mono font-black text-lg text-white">MODO DESENVOLVEDOR</h2>
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-mono px-2 py-0.5 rounded-full uppercase">
                Ambiente de Testes / Admin
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Ferramentas de simulação de pedidos, injeção de saldo, logs e inspeção do sistema.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onLoadSampleData && (
            <button
              onClick={onLoadSampleData}
              className="px-3 py-2 bg-indigo-950 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-200 text-xs font-mono font-bold rounded-xl flex items-center gap-1.5 transition-colors"
              title="Carregar itens de teste"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Carregar Itens Demo</span>
            </button>
          )}

          <button
            onClick={onResetData}
            className="px-3.5 py-2 bg-red-950 hover:bg-red-900 border border-red-700/60 text-red-200 text-xs font-mono font-bold rounded-xl flex items-center gap-2 transition-colors"
            title="Restaurar dados zerados"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            <span>Resetar do Zero</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 font-mono text-xs border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveSubTab('simulator')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-bold transition-all ${
            activeSubTab === 'simulator'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <FastForward className="w-3.5 h-3.5" />
          <span>Simulador de Pedidos</span>
        </button>

        <button
          onClick={() => setActiveSubTab('wallet')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-bold transition-all ${
            activeSubTab === 'wallet'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Coins className="w-3.5 h-3.5" />
          <span>Injetor de Carteira</span>
        </button>

        <button
          onClick={() => setActiveSubTab('logs')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-bold transition-all ${
            activeSubTab === 'logs'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Console de Logs ({logs.length})</span>
        </button>
      </div>

      {/* SUBTAB 1: Order Simulator */}
      {activeSubTab === 'simulator' && (
        <div className="space-y-4 font-mono text-xs">
          <h3 className="text-amber-400 font-bold">
            Simulação de Avanço de Etapas de Entrega (Acelerar Tempo de Envio):
          </h3>

          {orders.length === 0 ? (
            <p className="text-slate-500 text-center py-6">
              Nenhum pedido ativo. Faça uma compra em Modo Comprador para simular a entrega.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-amber-400">{ord.orderNumber}</span>
                      <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">
                        Status Atual: {ord.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Cliente: {ord.shippingAddress.fullName} • Código Rastreio: {ord.trackingCode}
                    </p>
                  </div>

                  <button
                    onClick={() => onAdvanceOrderStatus(ord.id)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-transform shrink-0"
                  >
                    <FastForward className="w-3.5 h-3.5" />
                    <span>Avançar Etapa do Pedido ➔</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: Wallet Injector */}
      {activeSubTab === 'wallet' && (
        <div className="space-y-4 font-mono text-xs">
          <h3 className="text-amber-400 font-bold">Injetar Moedas Virtuais e Créditos de Teste:</h3>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onAddCoins(1000)}
              className="px-4 py-3 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold rounded-2xl flex items-center gap-2"
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>+1.000 NovaCoins (R$ 10,00)</span>
            </button>

            <button
              onClick={() => onAddCoins(5000)}
              className="px-4 py-3 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold rounded-2xl flex items-center gap-2"
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>+5.000 NovaCoins (R$ 50,00)</span>
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 3: System Event Logs */}
      {activeSubTab === 'logs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 font-mono text-[11px] space-y-2 h-64 overflow-y-auto">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start gap-2 text-slate-300 border-b border-slate-800/60 pb-1.5">
              <span className="text-slate-500 text-[10px] shrink-0">{log.timestamp}</span>
              <span className="font-bold text-amber-400">[{log.type.toUpperCase()}]:</span>
              <span className="text-slate-200">{log.message}</span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
