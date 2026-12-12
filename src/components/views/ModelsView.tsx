import React from 'react';
import { AiModelOption } from '../../types';
import { Cpu, CheckCircle2, Sparkles, Shield, Zap } from 'lucide-react';

interface ModelsViewProps {
  models: AiModelOption[];
  selectedModel: string;
  setSelectedModel: (modelId: string) => void;
}

export const ModelsView: React.FC<ModelsViewProps> = ({ models, selectedModel, setSelectedModel }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Cpu className="w-7 h-7 text-red-500" />
          <span>NEXUS AI Router & Modelos</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Gerencie o roteador multimodelo da plataforma. Cada agente pode ser configurado com um provedor e modelo independente.
        </p>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.map(m => {
          const isSelected = selectedModel === m.id;
          return (
            <div
              key={m.id}
              className={`bg-[#0b0b0f] border rounded-xl p-6 flex flex-col justify-between transition-all group shadow-xl relative overflow-hidden ${
                isSelected ? 'border-red-500 ring-2 ring-red-500/20 bg-gradient-to-b from-red-950/20 to-[#0b0b0f]' : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-mono px-3 py-1 rounded-bl-lg font-bold">
                  Ativo Global
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-red-400 shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base tracking-wide">{m.name}</h3>
                    <p className="text-xs text-zinc-400 font-mono mt-0.5">{m.provider}</p>
                  </div>
                </div>

                <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800 space-y-2 text-xs font-mono text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Janela de Contexto:</span>
                    <span className="text-white font-bold">{m.contextWindow}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Velocidade:</span>
                    <span className="text-red-400 font-bold">{m.speed}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Custo:</span>
                    <span className="text-emerald-400 font-bold">{m.cost}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Modular Router</span>
                <button
                  onClick={() => setSelectedModel(m.id)}
                  disabled={isSelected}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                      : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/40'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Em Uso</span>
                    </>
                  ) : (
                    <span>Definir como Padrão</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
