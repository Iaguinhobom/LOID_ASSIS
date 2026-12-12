import React, { useState } from 'react';
import { Agent } from '../../types';
import { Users, Play, Settings, Trash2, Sparkles, Shield, Cpu, Plus } from 'lucide-react';

interface AgentsViewProps {
  agents: Agent[];
  onStartChat: (agent: Agent) => void;
  onSelectAgent: (agent: Agent) => void;
  setCurrentTab: (tab: string) => void;
  onDeleteAgent?: (id: string) => void;
}

export const AgentsView: React.FC<AgentsViewProps> = ({
  agents,
  onStartChat,
  onSelectAgent,
  setCurrentTab,
  onDeleteAgent,
}) => {
  const [filter, setFilter] = useState<'all' | 'official' | 'custom'>('all');

  const filteredAgents = agents.filter(a => {
    if (filter === 'official') return a.isOfficial;
    if (filter === 'custom') return !a.isOfficial;
    return true;
  });

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Users className="w-7 h-7 text-red-500" />
            <span>Gerenciamento de Agentes</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Equipe oficial LORD NEXUS e agentes personalizados com permissões e modelos configuráveis.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-1 flex items-center">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filter === 'all' ? 'bg-red-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Todos ({agents.length})
            </button>
            <button
              onClick={() => setFilter('official')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filter === 'official' ? 'bg-red-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Oficiais (4)
            </button>
            <button
              onClick={() => setFilter('custom')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filter === 'custom' ? 'bg-red-600 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Customizados ({agents.filter(a => !a.isOfficial).length})
            </button>
          </div>
          <button
            onClick={() => setCurrentTab('create-agent')}
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-lg shadow-red-950/40 border border-red-500/40 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Agente</span>
          </button>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => (
          <div
            key={agent.id}
            className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 flex flex-col justify-between hover:border-red-500/50 transition-all group shadow-xl relative overflow-hidden"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-900 opacity-80"></div>

            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-2xl shadow-inner group-hover:border-red-500/40 transition-colors">
                    {agent.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base tracking-wide flex items-center gap-2">
                      {agent.name}
                      {agent.isOfficial && (
                        <span className="text-[9px] font-mono bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full border border-red-500/30">
                          Oficial
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-red-400 font-mono mt-0.5">{agent.role} • {agent.specialty}</p>
                  </div>
                </div>
                <span className="px-2 py-1 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {agent.status}
                </span>
              </div>

              <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
                {agent.description}
              </p>

              <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800/80 space-y-2 text-[11px] font-mono">
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Modelo de IA:</span>
                  <span className="text-white flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-red-400" />
                    {agent.model}
                  </span>
                </div>
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Tarefas Executadas:</span>
                  <span className="text-emerald-400 font-bold">{agent.metrics.tasksCompleted}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between">
              <button
                onClick={() => onStartChat(agent)}
                className="px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs font-semibold flex items-center gap-2 border border-red-500/30 transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Conversar</span>
              </button>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSelectAgent(agent)}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
                  title="Configurações do Agente"
                >
                  <Settings className="w-4 h-4" />
                </button>
                {!agent.isOfficial && onDeleteAgent && (
                  <button
                    onClick={() => onDeleteAgent(agent.id)}
                    className="p-2 rounded-lg bg-zinc-900 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 border border-zinc-800 transition-colors"
                    title="Excluir Agente"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
