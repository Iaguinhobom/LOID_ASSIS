import React from 'react';
import { ExecutionRecord } from '../../types';
import { Activity, Play, CheckCircle2, Terminal, Shield, RefreshCw } from 'lucide-react';

interface ExecutionsViewProps {
  executions: ExecutionRecord[];
}

export const ExecutionsView: React.FC<ExecutionsViewProps> = ({ executions }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Activity className="w-7 h-7 text-red-500" />
          <span>NEXUS Execution Engine</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Gerenciamento de tarefas em execução distribuída por Cloud Runner, Browser Runner isolado e Device Bridge.
        </p>
      </div>

      {/* Runner Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase">Cloud Runner</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <h3 className="text-lg font-bold text-white">Ativo (Serverless Cloud)</h3>
          <p className="text-xs text-zinc-400">Processamento assíncrono de tarefas, chamadas de API e monitoramento.</p>
        </div>

        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase">Browser Runner</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <h3 className="text-lg font-bold text-white">Pronto (Isolado)</h3>
          <p className="text-xs text-zinc-400">Navegação em páginas autorizadas, raspagem e preenchimento de formulários.</p>
        </div>

        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400 uppercase">Device Bridge</span>
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          </div>
          <h3 className="text-lg font-bold text-white">Arquitetura Futura</h3>
          <p className="text-xs text-zinc-400">Pronto para futuras extensões de navegador e dispositivos Android conectados.</p>
        </div>
      </div>

      {/* Executions History List */}
      <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-6 shadow-xl">
        <h3 className="font-bold text-white text-base tracking-wide flex items-center gap-2">
          <Terminal className="w-5 h-5 text-red-500" />
          <span>Histórico de Execuções e Logs Detalhados</span>
        </h3>

        <div className="space-y-4">
          {executions.map(ex => (
            <div key={ex.id} className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded text-xs font-mono bg-red-950 text-red-300 border border-red-500/30">
                    {ex.agentName}
                  </span>
                  <span className="text-sm font-bold text-white">{ex.task}</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                  <span>{ex.runnerType}</span>
                  <span className="text-emerald-400 font-bold">● {ex.status}</span>
                </div>
              </div>

              {ex.result && (
                <div className="p-3 bg-black/60 rounded-lg border border-zinc-800 text-xs text-zinc-300 font-mono">
                  <strong>Resultado:</strong> {ex.result}
                </div>
              )}

              <div className="p-3 bg-black rounded-lg border border-zinc-800/80 space-y-1 font-mono text-[11px] text-zinc-400">
                <div className="text-zinc-500 uppercase text-[9px] mb-1">Logs de Execução:</div>
                {ex.logs.map((log, idx) => (
                  <div key={idx} className="text-emerald-400/90">{log}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
