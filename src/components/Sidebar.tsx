import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  Wrench, 
  Cpu, 
  Layers, 
  Activity, 
  History, 
  Bell, 
  ShieldCheck, 
  Settings, 
  Radio,
  Terminal,
  X,
  Download
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activeAgentsCount: number;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, activeAgentsCount, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'agents', label: 'Meus Agentes', icon: Users, badge: activeAgentsCount },
    { id: 'create-agent', label: 'Criar Agente (IA)', icon: UserPlus, highlight: true },
    { id: 'tool-center', label: 'NEXUS Tool Center', icon: Wrench },
    { id: 'models', label: 'Modelos de IA', icon: Cpu },
    { id: 'teams', label: 'Equipes (Swarm)', icon: Layers },
    { id: 'executions', label: 'Motor de Execução', icon: Activity },
    { id: 'watcher', label: 'NEXUS Watcher', icon: Radio },
    { id: 'history', label: 'Histórico & Auditoria', icon: History },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'permissions', label: 'Permissões & Acessos', icon: ShieldCheck },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#050507] border-r border-[#1f1f23] flex flex-col h-screen select-none shrink-0 transition-transform duration-300 ease-in-out
        md:translate-x-0 md:sticky md:top-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-[#1f1f23]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shadow-lg shadow-red-950/50 border border-red-500/30">
              <Terminal className="w-5 h-5 text-red-100" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-wider text-white flex items-center gap-1.5">
                LOID <span className="text-red-500 font-black">NEXUS</span>
              </h1>
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Multi-Agent OS</p>
            </div>
          </div>
          {isOpen && onClose && (
            <button 
              onClick={onClose}
              className="md:hidden p-2 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
          <div className="px-3 pb-2 text-[10px] font-mono tracking-widest text-zinc-400 uppercase">Navegação Principal</div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  if (onClose) onClose();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-red-950/40 text-white border border-red-500/30 shadow-lg shadow-red-950/20'
                    : item.highlight
                    ? 'bg-red-600/10 text-red-400 border border-red-500/20 hover:bg-red-600/20'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-red-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="text-[10px] font-mono bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full border border-red-500/30">
                    {item.badge}
                  </span>
                )}
                {item.highlight && item.badge === undefined && (
                  <span className="text-[9px] font-mono uppercase bg-red-600 text-white px-1.5 py-0.5 rounded animate-pulse">
                    AI
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* System Status Footer */}
        <div className="p-4 border-t border-[#1f1f23] bg-[#030304]/80">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-mono text-zinc-300">NEXUS Core 3.5</span>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">100% Free</span>
          </div>
          <div className="text-[10px] text-zinc-400 font-mono">
            Router: <span className="text-red-400">Gemini 3.5 Flash-Lite</span>
          </div>
          <a
            href="/loid_nexus.zip"
            download="loid_nexus.zip"
            className="w-full mt-3 flex items-center justify-center gap-2 py-2 px-3 bg-red-950/40 hover:bg-red-900/50 border border-red-500/30 rounded-lg text-xs font-semibold text-red-200 transition-colors shadow-lg"
          >
            <Download className="w-3.5 h-3.5 text-red-400" />
            <span>Baixar Código (.ZIP)</span>
          </a>
        </div>
      </aside>
    </>
  );
};
