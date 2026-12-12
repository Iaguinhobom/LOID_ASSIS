export type AgentId = string;

export interface Agent {
  id: AgentId;
  name: string;
  avatar: string;
  role: string;
  specialty: string;
  description: string;
  goal: string;
  instructions: string;
  model: string;
  provider: string;
  status: 'active' | 'paused' | 'busy' | 'standby';
  tools: string[];
  permissions: string[];
  suggestedRoutines: string[];
  metrics: {
    tasksCompleted: number;
    successRate: number;
    uptime: string;
  };
  isOfficial?: boolean;
}

export interface ToolItem {
  id: string;
  name: string;
  provider: 'ObitoTech' | 'OmegaTech' | 'Nexus Core';
  category: 'Inteligência artificial' | 'Pesquisa' | 'YouTube' | 'Áudio' | 'Vídeo' | 'Imagens' | 'Conversão' | 'Desenvolvimento' | 'Utilidades' | 'Processamento de documentos';
  description: string;
  endpoint: string;
  method: 'GET' | 'POST';
  status: 'online' | 'degraded' | 'offline';
  authRequired: boolean;
  authorizedAgents: string[];
  usageCount: number;
}

export interface WatcherTarget {
  id: string;
  name: string;
  url: string;
  intervalMinutes: number;
  status: 'ONLINE' | 'DEGRADED' | 'OFFLINE' | 'PENDING';
  statusCode: number;
  latencyMs: number;
  lastChecked: string;
  active: boolean;
}

export interface SwarmTeam {
  id: string;
  name: string;
  objective: string;
  coordinatorId: string;
  memberIds: string[];
  status: 'idle' | 'running' | 'completed' | 'paused';
  createdAt: string;
  lastRunResult?: string;
}

export interface ExecutionRecord {
  id: string;
  agentId: string;
  agentName: string;
  task: string;
  runnerType: 'Cloud Runner' | 'Browser Runner' | 'Device Bridge';
  status: 'success' | 'running' | 'failed' | 'paused';
  startTime: string;
  endTime?: string;
  result?: string;
  logs: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface AiModelOption {
  id: string;
  name: string;
  provider: string;
  contextWindow: string;
  speed: 'Ultra-Fast' | 'Fast' | 'Balanced' | 'Deep';
  cost: 'Gratuito' | 'Standard';
  isDefault?: boolean;
}
