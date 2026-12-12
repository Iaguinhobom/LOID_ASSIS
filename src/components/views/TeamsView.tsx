import React, { useState } from 'react';
import { SwarmTeam, Agent } from '../../types';
import { Layers, Play, CheckCircle2, Users, Sparkles, RefreshCw } from 'lucide-react';

interface TeamsViewProps {
  teams: SwarmTeam[];
  agents: Agent[];
  onRunTeam: (teamId: string) => void;
}

export const TeamsView: React.FC<TeamsViewProps> = ({ teams, agents, onRunTeam }) => {
  const [runningId, setRunningId] = useState<string | null>(null);

  const handleExecute = async (teamId: string) => {
    setRunningId(teamId);
    setTimeout(() => {
      onRunTeam(teamId);
      setRunningId(null);
    }, 2000);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-red-500" />
          <span>NEXUS Swarm & Equipes de Agentes</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Coordenação colaborativa de múltiplos agentes com delegamento de tarefas estruturadas e compartilhamento de resultados.
        </p>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teams.map(team => {
          const isRunning = runningId === team.id;
          const coordinator = agents.find(a => a.id === team.coordinatorId);

          return (
            <div
              key={team.id}
              className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 flex flex-col justify-between hover:border-red-500/50 transition-all shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-900"></div>

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase bg-red-950/50 text-red-300 px-2.5 py-0.5 rounded border border-red-500/30">
                      Swarm Task Force
                    </span>
                    <h3 className="font-bold text-white text-lg tracking-wide mt-2">{team.name}</h3>
                  </div>
                  <span className="px-2 py-1 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {team.status === 'running' ? 'Executando' : 'Pronto'}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  {team.objective}
                </p>

                <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800 space-y-2 text-xs font-mono text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Coordenador:</span>
                    <span className="text-red-400 font-bold">{coordinator?.name || 'LORD'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Membros:</span>
                    <span className="text-white font-bold">{team.memberIds.length} agentes</span>
                  </div>
                  {team.lastRunResult && (
                    <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400">
                      <strong>Último Resultado:</strong> {team.lastRunResult}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-500">Criado em {team.createdAt}</span>
                <button
                  onClick={() => handleExecute(team.id)}
                  disabled={isRunning}
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-red-950/40 border border-red-500/40 transition-all disabled:opacity-50"
                >
                  {isRunning ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Coordenando Swarm...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Executar Missão em Equipe</span>
                    </>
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
