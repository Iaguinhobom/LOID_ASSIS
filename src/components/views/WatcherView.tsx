import React, { useState } from 'react';
import { WatcherTarget } from '../../types';
import { Radio, Plus, Play, RefreshCw, CheckCircle2, Shield, Trash2 } from 'lucide-react';

interface WatcherViewProps {
  targets: WatcherTarget[];
  onAddTarget: (target: WatcherTarget) => void;
  onDeleteTarget: (id: string) => void;
  onRunCheck: (id: string) => void;
}

export const WatcherView: React.FC<WatcherViewProps> = ({ targets, onAddTarget, onDeleteTarget, onRunCheck }) => {
  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [checking, setChecking] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl || !newName) return;

    const target: WatcherTarget = {
      id: 'target-' + Date.now(),
      name: newName,
      url: newUrl,
      intervalMinutes: 10,
      status: 'ONLINE',
      statusCode: 200,
      latencyMs: Math.floor(Math.random() * 200) + 50,
      lastChecked: 'Agora mesmo',
      active: true,
    };

    onAddTarget(target);
    setNewName('');
    setNewUrl('');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Radio className="w-7 h-7 text-red-500" />
          <span>NEXUS Watcher — Monitoramento Ativo</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Cadastre sites e APIs para verificações periódicas de disponibilidade HTTP, latência e registro de falhas.
        </p>
      </div>

      {/* Add Target Form */}
      <form onSubmit={handleAdd} className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-4 shadow-xl">
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-zinc-400 uppercase">Nome do Alvo</label>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Ex: Meu Servidor de Produção"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-zinc-400 uppercase">URL de Verificação</label>
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="https://exemplo.com"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
            required
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full px-5 py-3 rounded-lg bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-red-950/40 border border-red-500/40 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Cadastrar Alvo no Watcher</span>
          </button>
        </div>
      </form>

      {/* Targets List */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-base tracking-wide">Alvos Monitorados ({targets.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targets.map(t => (
            <div key={t.id} className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-900"></div>

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base tracking-wide">{t.name}</h4>
                    <p className="text-xs text-zinc-400 font-mono mt-1 truncate max-w-[240px]">{t.url}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {t.status}
                  </span>
                </div>

                <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800 space-y-2 text-xs font-mono text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Latência:</span>
                    <span className="text-white font-bold">{t.latencyMs}ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Status HTTP:</span>
                    <span className="text-emerald-400 font-bold">{t.statusCode} OK</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Última Verificação:</span>
                    <span className="text-zinc-400">{t.lastChecked}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button
                  onClick={() => onRunCheck(t.id)}
                  className="px-3.5 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs font-semibold flex items-center gap-2 border border-red-500/30 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Verificar Agora</span>
                </button>
                <button
                  onClick={() => onDeleteTarget(t.id)}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 border border-zinc-800 transition-colors"
                  title="Remover Alvo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
