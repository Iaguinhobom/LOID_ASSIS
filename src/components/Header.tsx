import React from 'react';
import { Bell, Sparkles, Cpu, ShieldCheck, Menu, Download } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  notificationsCount: number;
  selectedModel: string;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab, notificationsCount, selectedModel, onToggleSidebar }) => {
  const getTitle = () => {
    switch (currentTab) {
      case 'dashboard': return 'Dashboard Executivo';
      case 'agents': return 'Meus Agentes & Equipe';
      case 'create-agent': return 'Criar Agente (IA)';
      case 'agent-details': return 'Detalhes do Agente';
      case 'agent-chat': return 'Terminal de Conversa';
      case 'tool-center': return 'NEXUS Tool Center';
      case 'models': return 'Modelos de IA';
      case 'teams': return 'Equipes (Swarm)';
      case 'executions': return 'Motor de Execução';
      case 'watcher': return 'NEXUS Watcher';
      case 'history': return 'Histórico & Auditoria';
      case 'notifications': return 'Notificações';
      case 'permissions': return 'Permissões & Segurança';
      case 'settings': return 'Configurações';
      default: return 'LOID NEXUS';
    }
  };

  return (
    <header className="h-16 bg-[#09090b]/90 backdrop-blur-md border-b border-[#1f1f23] px-4 md:px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="md:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
          title="Abrir Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-sm md:text-lg font-bold text-white tracking-wide truncate max-w-[180px] md:max-w-none">
            {getTitle()}
          </h2>
          <p className="hidden md:block text-xs text-zinc-400 font-mono">
            Plataforma Multiagente Independente • Segurança e Criptografia Ativas
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Active Model Badge */}
        <button 
          onClick={() => setCurrentTab('models')}
          className="hidden lg:flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-300 hover:border-red-500/50 transition-colors"
        >
          <Cpu className="w-3.5 h-3.5 text-red-500" />
          <span>Router: <strong className="text-white">{selectedModel}</strong></span>
        </button>

        {/* Download ZIP Button */}
        <a
          href="/loid_nexus.zip"
          download="loid_nexus.zip"
          className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 px-3 py-2 rounded-lg text-xs font-semibold shadow transition-all hover:border-red-500/50"
          title="Baixar todos os arquivos do projeto em .ZIP"
        >
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Baixar ZIP</span>
          <span className="sm:hidden">ZIP</span>
        </a>

        {/* Quick Create Agent Button */}
        <button
          onClick={() => setCurrentTab('create-agent')}
          className="flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white px-3 md:px-4 py-2 rounded-lg text-xs font-semibold shadow-lg shadow-red-950/40 border border-red-500/40 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-200" />
          <span className="hidden sm:inline">Criar Agente com IA</span>
          <span className="sm:hidden">Criar</span>
        </button>

        {/* Notifications Icon Button */}
        <button
          onClick={() => setCurrentTab('notifications')}
          className="relative p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
          title="Notificações"
        >
          <Bell className="w-4 h-4" />
          {notificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-mono rounded-full flex items-center justify-center border border-[#09090b]">
              {notificationsCount}
            </span>
          )}
        </button>

        {/* Security / Permissions Quick Shield */}
        <button
          onClick={() => setCurrentTab('permissions')}
          className="hidden sm:block p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
          title="Segurança & Permissões"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
        </button>
      </div>
    </header>
  );
};
