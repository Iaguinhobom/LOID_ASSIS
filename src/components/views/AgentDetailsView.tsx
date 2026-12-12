import React from 'react';
import { Agent } from '../../types';
import { ArrowLeft, Settings, Cpu, Shield, Wrench, Play } from 'lucide-react';

interface AgentDetailsViewProps {
  agent: Agent;
  onBack: () => void;
  onStartChat: (agent: Agent) => void;
}

export const AgentDetailsView: React.FC<AgentDetailsViewProps> = ({ agent, onBack, onStartChat }) => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <span>{agent.avatar} {agent.name}</span>
            <span className="text-xs font-mono bg-red-500/20 text-red-300 px-2.5 py-0.5 rounded-full border border-red-500/30">
              {agent.role}
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">{agent.specialty}</p>
        </div>
      </div>

      <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-8 space-y-6 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-zinc-800">
          <div>
            <label className="text-xs font-mono text-zinc-500 uppercase">Objetivo Principal</label>
            <p className="text-sm text-white mt-1 leading-relaxed">{agent.goal}</p>
          </div>
          <div>
            <label className="text-xs font-mono text-zinc-500 uppercase">Modelo de IA Configurado</label>
            <p className="text-sm text-red-400 font-mono mt-1 flex items-center gap-1.5">
              <Cpu className="w-4 h-4" />
              {agent.model} ({agent.provider})
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-zinc-500 uppercase">Descrição Profissional</label>
          <p className="text-sm text-zinc-300 leading-relaxed">{agent.description}</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-zinc-500 uppercase">Instruções de Comportamento (System Prompt)</label>
          <pre className="p-4 bg-black rounded-xl border border-zinc-800 text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed">
            {agent.instructions}
          </pre>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-500 uppercase">Ferramentas Autorizadas</label>
            <div className="flex flex-wrap gap-2 pt-1">
              {agent.tools.map((t, idx) => (
                <span key={idx} className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-red-400">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-500 uppercase">Permissões de Segurança</label>
            <div className="flex flex-wrap gap-2 pt-1">
              {agent.permissions.map((p, idx) => (
                <span key={idx} className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <button
            onClick={() => onStartChat(agent)}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-red-950/40 border border-red-500/40 transition-all"
          >
            <Play className="w-4 h-4" />
            <span>Iniciar Conversa com {agent.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
