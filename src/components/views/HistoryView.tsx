import React from 'react';
import { ExecutionRecord } from '../../types';
import { History, Terminal, CheckCircle2 } from 'lucide-react';

interface HistoryViewProps {
  executions: ExecutionRecord[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ executions }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <History className="w-7 h-7 text-red-500" />
          <span>Histórico & Auditoria</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Registro imutável de todas as execuções, chamadas de ferramentas e auditoria de segurança do LOID NEXUS.
        </p>
      </div>

      <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-4 shadow-xl">
        <h3 className="font-bold text-white text-base">Atividades Registradas ({executions.length})</h3>
        <div className="space-y-3">
          {executions.map(ex => (
            <div key={ex.id} className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-white">{ex.agentName}</span>
                  <span className="text-[10px] font-mono bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded">{ex.runnerType}</span>
                  <span className="text-[10px] font-mono text-zinc-500">{ex.startTime}</span>
                </div>
                <p className="text-xs text-zinc-300">{ex.task}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5 self-start md:self-auto">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{ex.status}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
