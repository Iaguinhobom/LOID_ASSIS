import React, { useState, useEffect } from 'react';
import { Agent, ToolItem, WatcherTarget, SwarmTeam, ExecutionRecord, NotificationItem, AiModelOption } from './types';
import { INITIAL_AGENTS, INITIAL_TOOLS, INITIAL_WATCHER_TARGETS, INITIAL_TEAMS, INITIAL_EXECUTIONS, INITIAL_NOTIFICATIONS, AI_MODELS } from './data/initialData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/views/DashboardView';
import { AgentsView } from './components/views/AgentsView';
import { CreateAgentView } from './components/views/CreateAgentView';
import { AgentDetailsView } from './components/views/AgentDetailsView';
import { AgentChatView } from './components/views/AgentChatView';
import { ToolCenterView } from './components/views/ToolCenterView';
import { ModelsView } from './components/views/ModelsView';
import { TeamsView } from './components/views/TeamsView';
import { ExecutionsView } from './components/views/ExecutionsView';
import { WatcherView } from './components/views/WatcherView';
import { HistoryView } from './components/views/HistoryView';
import { NotificationsView } from './components/views/NotificationsView';
import { PermissionsView } from './components/views/PermissionsView';
import { SettingsView } from './components/views/SettingsView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // State with localStorage persistence
  const [agents, setAgents] = useState<Agent[]>(() => {
    const saved = localStorage.getItem('loid_nexus_agents');
    return saved ? JSON.parse(saved) : INITIAL_AGENTS;
  });

  const [tools] = useState<ToolItem[]>(INITIAL_TOOLS);
  
  const [watcherTargets, setWatcherTargets] = useState<WatcherTarget[]>(() => {
    const saved = localStorage.getItem('loid_nexus_watchers');
    return saved ? JSON.parse(saved) : INITIAL_WATCHER_TARGETS;
  });

  const [teams, setTeams] = useState<SwarmTeam[]>(INITIAL_TEAMS);
  const [executions, setExecutions] = useState<ExecutionRecord[]>(INITIAL_EXECUTIONS);
  
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [models] = useState<AiModelOption[]>(AI_MODELS);
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.5-flash-lite');

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  useEffect(() => {
    localStorage.setItem('loid_nexus_agents', JSON.stringify(agents));
  }, [agents]);

  useEffect(() => {
    localStorage.setItem('loid_nexus_watchers', JSON.stringify(watcherTargets));
  }, [watcherTargets]);

  const activeAgentsCount = agents.filter(a => a.status === 'active').length;
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const handleSaveAgent = (newAgent: Agent) => {
    setAgents(prev => [newAgent, ...prev]);
    setNotifications(prev => [
      {
        id: 'notif-' + Date.now(),
        title: `Novo Agente Criado: ${newAgent.name}`,
        message: `O agente ${newAgent.name} foi aprovado e ativado com sucesso na plataforma.`,
        type: 'success',
        timestamp: 'Agora mesmo',
        read: false,
      },
      ...prev
    ]);
  };

  const handleDeleteAgent = (id: string) => {
    setAgents(prev => prev.filter(a => a.id !== id));
  };

  const handleAddWatcherTarget = (target: WatcherTarget) => {
    setWatcherTargets(prev => [target, ...prev]);
  };

  const handleDeleteWatcherTarget = (id: string) => {
    setWatcherTargets(prev => prev.filter(t => t.id !== id));
  };

  const handleRunWatcherCheck = async (id: string) => {
    const target = watcherTargets.find(t => t.id === id);
    if (!target) return;

    try {
      const res = await fetch('/api/watcher/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: target.url }),
      });
      const data = await res.json();

      setWatcherTargets(prev => prev.map(t => {
        if (t.id === id) {
          return {
            ...t,
            status: data.status,
            statusCode: data.statusCode,
            latencyMs: data.latencyMs,
            lastChecked: 'Agora mesmo',
          };
        }
        return t;
      }));
    } catch (e) {
      console.error('Watcher check error:', e);
    }
  };

  const handleRunTeam = (teamId: string) => {
    setTeams(prev => prev.map(t => {
      if (t.id === teamId) {
        return {
          ...t,
          status: 'completed',
          lastRunResult: 'Missão executada com sucesso pelo Swarm coordenado por LORD.',
        };
      }
      return t;
    }));

    setExecutions(prev => [
      {
        id: 'exec-' + Date.now(),
        agentId: 'lord-01',
        agentName: 'LORD (Coordenador Swarm)',
        task: 'Execução de missão em equipe colaborativa',
        runnerType: 'Cloud Runner',
        status: 'success',
        startTime: new Date().toLocaleTimeString(),
        result: 'Missão completada com cooperação dos agentes do enxame.',
        logs: [
          '[Swarm] LORD inicializou diretrizes de coordenação.',
          '[Swarm] ATLAS pesquisou dados e SEXTA-FEIRA verificou alvos.',
          '[Swarm] NINA gerou o relatório consolidado final.'
        ]
      },
      ...prev
    ]);
  };

  const handleStartChat = (agent: Agent) => {
    setSelectedAgent(agent);
    setCurrentTab('agent-chat');
  };

  const handleSelectAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setCurrentTab('agent-details');
  };

  return (
    <div className="flex bg-[#030304] text-white min-h-screen font-sans selection:bg-red-500 selection:text-white overflow-x-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        activeAgentsCount={activeAgentsCount}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          notificationsCount={unreadNotificationsCount}
          selectedModel={selectedModel}
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-0">
          {currentTab === 'dashboard' && (
            <DashboardView
              agents={agents}
              executions={executions}
              watcherTargets={watcherTargets}
              setCurrentTab={setCurrentTab}
              onSelectAgent={handleSelectAgent}
              onStartChat={handleStartChat}
            />
          )}

          {currentTab === 'agents' && (
            <AgentsView
              agents={agents}
              onStartChat={handleStartChat}
              onSelectAgent={handleSelectAgent}
              setCurrentTab={setCurrentTab}
              onDeleteAgent={handleDeleteAgent}
            />
          )}

          {currentTab === 'create-agent' && (
            <CreateAgentView
              onSaveAgent={handleSaveAgent}
              setCurrentTab={setCurrentTab}
            />
          )}

          {currentTab === 'agent-details' && selectedAgent && (
            <AgentDetailsView
              agent={selectedAgent}
              onBack={() => setCurrentTab('agents')}
              onStartChat={handleStartChat}
            />
          )}

          {currentTab === 'agent-chat' && selectedAgent && (
            <AgentChatView
              agent={selectedAgent}
              onBack={() => setCurrentTab('agents')}
            />
          )}

          {currentTab === 'tool-center' && (
            <ToolCenterView tools={tools} />
          )}

          {currentTab === 'models' && (
            <ModelsView
              models={models}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
            />
          )}

          {currentTab === 'teams' && (
            <TeamsView
              teams={teams}
              agents={agents}
              onRunTeam={handleRunTeam}
            />
          )}

          {currentTab === 'executions' && (
            <ExecutionsView executions={executions} />
          )}

          {currentTab === 'watcher' && (
            <WatcherView
              targets={watcherTargets}
              onAddTarget={handleAddWatcherTarget}
              onDeleteTarget={handleDeleteWatcherTarget}
              onRunCheck={handleRunWatcherCheck}
            />
          )}

          {currentTab === 'history' && (
            <HistoryView executions={executions} />
          )}

          {currentTab === 'notifications' && (
            <NotificationsView
              notifications={notifications}
              onMarkAllAsRead={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
            />
          )}

          {currentTab === 'permissions' && (
            <PermissionsView />
          )}

          {currentTab === 'settings' && (
            <SettingsView />
          )}
        </main>
      </div>
    </div>
  );
}
