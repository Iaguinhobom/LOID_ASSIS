import React from 'react';
import { ShieldCheck, Lock, Unlock, Key } from 'lucide-react';

export const PermissionsView: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-emerald-400" />
          <span>Controle de Permissões & Segurança</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Isolamento de dados entre usuários, chaves de API blindadas no backend e controle granular de acesso por agente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Lock className="w-4 h-4 text-red-500" />
            <span>Segurança de Credenciais</span>
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Nenhuma chave privada de API (Gemini, ObitoTech, OmegaTech) é exposta no frontend. Todas as requisições externas são executadas com segurança pelo backend Express.
          </p>
          <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800 text-xs font-mono text-emerald-400">
            ✓ Backend Proxy Ativo em /api/*
          </div>
        </div>

        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Key className="w-4 h-4 text-emerald-400" />
            <span>Isolamento de Execução</span>
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Agentes operam sob regras estritas de permissão. Instruções encontradas em páginas externas jamais sobrescrevem as diretrizes de segurança do sistema.
          </p>
          <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800 text-xs font-mono text-emerald-400">
            ✓ Blindagem Anti-Injeção Ativa
          </div>
        </div>
      </div>
    </div>
  );
};
