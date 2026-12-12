import React from 'react';
import { Agent, ExecutionRecord, WatcherTarget } from '../../types';
import { Sparkles, Users, Activity, Radio, ArrowUpRight, Play, ShieldAlert, CheckCircle2, Cpu, Wrench } from 'lucide-react';

interface DashboardViewProps {
  agents: Agent[];
  executions: ExecutionRecord[];
  watcherTargets: WatcherTarget[];
  setCurrentTab: (tab: string) => void;
  onSelectAgent: (agent: Agent) => void;
  onStartChat: (agent: Agent) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  agents,
  executions,
  watcherTargets,
  setCurrentTab,
  onSelectAgent,
  onStartChat,
}) => {
  const activeCount = agents.filter(a => a.status === 'active').length;
  const onlineWatchers = watcherTargets.filter(w => w.status === 'ONLINE').length;
  const totalTasks = agents.reduce((acc, curr) => acc + curr.metrics.tasksCompleted, 0);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-950/60 via-[#0d0d12] to-black border border-red-500/30 p-8 shadow-2xl">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>LOID NEXUS • Plataforma Multiagente Avançada</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Central de Comando <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300">Autônoma</span>
          </h1>
          <p className="text-zinc-300 text-sm leading-relaxed">
            Gerencie seus assistentes especializados (LORD, NINA, SEXTA-FEIRA e ATLAS), monitore o enxame em tempo real e execute tarefas complexas utilizando o NEXUS AI Router e ferramentas integradas (ObitoTech & OmegaTech).
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setCurrentTab('create-agent')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-red-950/50 border border-red-500/40 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Criar Novo Agente com IA</span>
            </button>
            <button
              onClick={() => setCurrentTab('agents')}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-semibold text-xs tracking-wider uppercase flex items-center gap-2 border border-zinc-800 transition-all"
            >
              <Users className="w-4 h-4 text-red-500" />
              <span>Ver Equipe Oficial ({agents.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#0b0b0f] border border-zinc-800/80 rounded-xl p-5 relative overflow-hidden group hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Agentes Ativos</span>
            <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{activeCount}</span>
            <span className="text-xs text-emerald-400 font-mono">/ {agents.length} totais</span>
          </div>
          <div className="mt-2 text-[11px] text-zinc-400">LORD, NINA, SEXTA-FEIRA, ATLAS prontos</div>
        </div>

        <div className="bg-[#0b0b0f] border border-zinc-800/80 rounded-xl p-5 relative overflow-hidden group hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Tarefas Concluídas</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{totalTasks.toLocaleString()}</span>
            <span className="text-xs text-emerald-400 font-mono">99.4% sucesso</span>
          </div>
          <div className="mt-2 text-[11px] text-zinc-400">Processadas via Cloud Runner</div>
        </div>

        <div className="bg-[#0b0b0f] border border-zinc-800/80 rounded-xl p-5 relative overflow-hidden group hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">NEXUS Watcher</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <Radio className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{onlineWatchers}/{watcherTargets.length}</span>
            <span className="text-xs text-emerald-400 font-mono">Online</span>
          </div>
          <div className="mt-2 text-[11px] text-zinc-400">Monitoramento ativo 24/7</div>
        </div>

        <div className="bg-[#0b0b0f] border border-zinc-800/80 rounded-xl p-5 relative overflow-hidden group hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">AI Router Model</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-lg font-bold text-white font-mono truncate">Gemini 3.5</span>
            <span className="text-xs text-red-400 font-mono">Flash-Lite</span>
          </div>
          <div className="mt-2 text-[11px] text-zinc-400">Modo multimodelo conectado</div>
        </div>
      </div>

      {/* Official Agents Grid Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Os Quatro Agentes Oficiais</h3>
            <p className="text-xs text-zinc-400">Comandante, Comunicadora, Operadora e Pesquisador</p>
          </div>
          <button
            onClick={() => setCurrentTab('agents')}
            className="text-xs text-red-400 hover:text-red-300 font-mono flex items-center gap-1 transition-colors"
          >
            <span>Ver todos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {agents.slice(0, 4).map((agent) => (
            <div
              key={agent.id}
              className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-5 flex flex-col justify-between hover:border-red-500/50 transition-all group shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 flex items-center justify-center text-2xl shadow-md group-hover:border-red-500/50 transition-colors">
                    {agent.avatar}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Ativo
                  </span>
                </div>
                <div className="mt-4">
                  <h4 className="font-bold text-white text-base tracking-wide flex items-center gap-2">
                    {agent.name}
                    <span className="text-[10px] font-mono font-normal text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                      {agent.role}
                    </span>
                  </h4>
                  <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                    {agent.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                <button
                  onClick={() => onStartChat(agent)}
                  className="px-3.5 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs font-semibold flex items-center gap-2 border border-red-500/30 transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Conversar</span>
                </button>
                <button
                  onClick={() => onSelectAgent(agent)}
                  className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-800 transition-colors"
                >
                  Detalhes
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Executions & Watcher Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Executions */}
        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm tracking-wide flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-500" />
              <span>Últimas Execuções</span>
            </h3>
            <button
              onClick={() => setCurrentTab('executions')}
              className="text-xs text-zinc-400 hover:text-white font-mono"
            >
              Ver motor
            </button>
          </div>
          <div className="space-y-3">
            {executions.slice(0, 3).map((ex) => (
              <div key={ex.id} className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{ex.agentName}</span>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded">{ex.runnerType}</span>
                  </div>
                  <p className="text-xs text-zinc-300">{ex.task}</p>
                </div>
                <span className="px-2 py-1 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Sucesso
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Watcher Status */}
        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm tracking-wide flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-500" />
              <span>NEXUS Watcher (Status de Alvos)</span>
            </h3>
            <button
              onClick={() => setCurrentTab('watcher')}
              className="text-xs text-zinc-400 hover:text-white font-mono"
            >
              Configurar
            </button>
          </div>
          <div className="space-y-3">
            {watcherTargets.map((w) => (
              <div key={w.id} className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{w.name}</span>
                    <span className="text-[10px] font-mono text-zinc-400">{w.latencyMs}ms</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-mono truncate max-w-xs">{w.url}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">{w.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
