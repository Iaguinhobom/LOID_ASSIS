import React, { useState } from 'react';
import { Agent } from '../../types';
import { Sparkles, Bot, Shield, Check, ArrowRight, RefreshCw, Cpu, Wrench } from 'lucide-react';

interface CreateAgentViewProps {
  onSaveAgent: (newAgent: Agent) => void;
  setCurrentTab: (tab: string) => void;
}

export const CreateAgentView: React.FC<CreateAgentViewProps> = ({ onSaveAgent, setCurrentTab }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'input' | 'review'>('input');
  
  // Editable generated config
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    goal: '',
    instructions: '',
    specialty: '',
    recommendedModel: 'gemini-3.5-flash-lite',
    requiredTools: ['web_search', 'nexus-http-checker'],
    requiredPermissions: ['network_read', 'execution_run'],
    suggestedRoutines: ['Verificação diária', 'Relatório automático'],
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/agents/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: prompt }),
      });
      const data = await res.json();
      const config = data.fallback || data;

      setFormData({
        name: config.name || 'Agente Nexus',
        description: config.description || prompt,
        goal: config.goal || 'Executar tarefas especializadas.',
        instructions: config.instructions || 'Você é um assistente autônomo da plataforma LOID NEXUS.',
        specialty: config.specialty || 'Automação',
        recommendedModel: config.recommendedModel || 'gemini-3.5-flash-lite',
        requiredTools: config.requiredTools || ['web_search'],
        requiredPermissions: config.requiredPermissions || ['network_read'],
        suggestedRoutines: config.suggestedRoutines || ['Rotina padrão'],
      });
      setStep('review');
    } catch (err) {
      console.error('Generation error:', err);
      // Fallback manual
      setFormData({
        name: 'Agente ' + prompt.slice(0, 10),
        description: prompt,
        goal: 'Atender instruções do operador.',
        instructions: 'Você é um agente autônomo especializado criado para: ' + prompt,
        specialty: 'Geral',
        recommendedModel: 'gemini-3.5-flash-lite',
        requiredTools: ['web_search'],
        requiredPermissions: ['network_read'],
        suggestedRoutines: ['Verificação sob demanda'],
      });
      setStep('review');
    } finally {
      setLoading(false);
    }
  };

  const handleFinalApproval = () => {
    const newAgent: Agent = {
      id: 'agent-' + Date.now(),
      name: formData.name,
      avatar: '🤖',
      role: formData.specialty,
      specialty: formData.specialty,
      description: formData.description,
      goal: formData.goal,
      instructions: formData.instructions,
      model: formData.recommendedModel,
      provider: 'Google Gemini',
      status: 'active',
      tools: formData.requiredTools,
      permissions: formData.requiredPermissions,
      suggestedRoutines: formData.suggestedRoutines,
      metrics: { tasksCompleted: 0, successRate: 100, uptime: '100%' },
      isOfficial: false,
    };

    onSaveAgent(newAgent);
    setCurrentTab('agents');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Sparkles className="w-7 h-7 text-red-500 animate-spin-slow" />
          <span>NEXUS Agent Creator (IA)</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Descreva em linguagem natural o trabalho desejado. O sistema interpretará e gerará a configuração completa, permissões e rotinas.
        </p>
      </div>

      {step === 'input' ? (
        <form onSubmit={handleGenerate} className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-8 space-y-6 shadow-2xl">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-zinc-300 uppercase tracking-wider">
              Descreva o Agente Desejado:
            </label>
            <textarea
              rows={5}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex: Quero um agente que monitore meu site e verifique se está online a cada 10 minutos, gerando um relatório em caso de falhas."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 transition-colors leading-relaxed"
              required
            />
          </div>

          <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-4 text-xs text-zinc-400 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Motor de Geração com Gemini 3.5 Flash-Lite:</strong> O modelo analisará sua descrição para definir comportamento, ferramentas essenciais, modelo recomendado e permissões de segurança.
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-red-950/50 border border-red-500/40 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Interpretando Objetivo...</span>
                </>
              ) : (
                <>
                  <span>Gerar Configuração do Agente</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div>
              <h3 className="text-lg font-bold text-white">Tela de Revisão e Aprovação Explícita</h3>
              <p className="text-xs text-zinc-400">Verifique e ajuste os parâmetros gerados pela IA antes de ativar o agente.</p>
            </div>
            <button
              onClick={() => setStep('input')}
              className="text-xs text-zinc-400 hover:text-white font-mono underline"
            >
              Regerar com outra descrição
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase">Nome do Agente</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase">Especialidade</label>
              <input
                type="text"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400 uppercase">Descrição Profissional</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400 uppercase">Instruções de Comportamento (System Prompt)</label>
            <textarea
              rows={4}
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500 leading-relaxed font-mono text-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase">Modelo de IA Recomendado</label>
              <select
                value={formData.recommendedModel}
                onChange={(e) => setFormData({ ...formData, recommendedModel: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
              >
                <option value="gemini-3.5-flash-lite">Gemini 3.5 Flash-Lite (Recomendado)</option>
                <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase">Ferramentas Atribuídas</label>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-mono text-red-400 flex flex-wrap gap-2">
                {formData.requiredTools.map((t, idx) => (
                  <span key={idx} className="bg-red-950/40 border border-red-500/30 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-4 text-xs text-zinc-300 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>O agente requer aprovação explícita do operador para ser ativado na plataforma.</span>
            </div>
            <button
              onClick={handleFinalApproval}
              className="px-6 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-emerald-950/50 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Aprovar e Ativar Agente</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
