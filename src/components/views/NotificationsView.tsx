import React from 'react';
import { NotificationItem } from '../../types';
import { Bell, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({ notifications, onMarkAllAsRead }) => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Bell className="w-7 h-7 text-red-500" />
            <span>Central de Notificações</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Alertas do enxame de agentes, status de watchers e atualizações da plataforma.</p>
        </div>
        <button
          onClick={onMarkAllAsRead}
          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-800 transition-colors"
        >
          Marcar todas como lidas
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`p-5 rounded-xl border flex items-start gap-4 transition-all ${
              n.read ? 'bg-[#0b0b0f] border-zinc-800 opacity-75' : 'bg-[#0b0b0f] border-red-500/30 shadow-lg shadow-red-950/20'
            }`}
          >
            <div className="p-2 rounded-lg bg-red-500/10 text-red-400 shrink-0">
              {n.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Info className="w-5 h-5" />}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-sm">{n.title}</h4>
                <span className="text-[10px] font-mono text-zinc-500">{n.timestamp}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
