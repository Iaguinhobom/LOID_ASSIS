import React from 'react';
import { Settings, Cpu, Shield, Database, Sparkles } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Settings className="w-7 h-7 text-red-500" />
          <span>Configurações Gerais</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">Parâmetros operacionais e preferências da plataforma LOID NEXUS.</p>
      </div>

      <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h4 className="font-bold text-white text-sm">Modelo Padrão da Plataforma</h4>
            <p className="text-xs text-zinc-400">Utilizado por padrão pelo NEXUS Agent Creator e roteamento geral.</p>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-red-950/40 text-red-300 font-mono text-xs border border-red-500/30">
            Gemini 3.5 Flash-Lite
          </span>
        </div>

        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h4 className="font-bold text-white text-sm">Modo de Negócio</h4>
            <p className="text-xs text-zinc-400">O NEXUS é inteiramente gratuito para operadores e desenvolvedores.</p>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-emerald-950/40 text-emerald-400 font-mono text-xs border border-emerald-500/30">
            Gratuito (Free Tier)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-white text-sm">Armazenamento & Persistência</h4>
            <p className="text-xs text-zinc-400">Banco de dados local e estado seguro sincronizados.</p>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-zinc-900 text-zinc-300 font-mono text-xs border border-zinc-800">
            Nexus Storage v3.5
          </span>
        </div>
      </div>
    </div>
  );
};
