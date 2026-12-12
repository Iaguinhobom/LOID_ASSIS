import React, { useState, useRef, useEffect } from 'react';
import { Agent } from '../../types';
import { Send, Bot, User, Sparkles, ArrowLeft, RefreshCw, Cpu, ShieldCheck, Copy, Check, Terminal, Zap, Flame } from 'lucide-react';

interface AgentChatViewProps {
  agent: Agent;
  onBack: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AgentChatView: React.FC<AgentChatViewProps> = ({ agent, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Sistemas online. Sou o **${agent.name}** (${agent.role}). ${agent.goal}\n\nComo posso coordenar ou executar sua missão em nossa rede neural hoje?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const starterPrompts = [
    "Executar diagnóstico completo de sistemas",
    "Analisar o objetivo e criar plano tático",
    "Consultar ferramentas disponíveis no Tool Center",
    "Gerar relatório executivo resumido"
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const historyForApi = messages.concat(userMsg).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        content: m.content,
      }));

      const res = await fetch('/api/agents/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentName: agent.name,
          agentInstructions: agent.instructions,
          messages: historyForApi,
          model: agent.model,
        }),
      });

      const data = await res.json();
      const replyText = data.reply || 'Sem resposta gerada pelo agente.';

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `[Erro de Comunicação Neural]: Não foi possível conectar ao motor de IA (${err.message}).`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-5xl mx-auto p-2 md:p-6">
      {/* Top Bar */}
      <div className="bg-[#0b0b0f]/90 backdrop-blur-md border border-zinc-800/80 rounded-t-2xl p-4 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors border border-zinc-800"
            title="Voltar"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="relative">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-950 via-zinc-900 to-black border border-red-500/40 flex items-center justify-center text-2xl shadow-lg shadow-red-950/30">
              {agent.avatar}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0b0b0f] animate-pulse"></span>
          </div>
          <div>
            <h3 className="font-bold text-white text-sm md:text-base tracking-wide flex items-center gap-2">
              {agent.name}
              <span className="text-[10px] font-mono bg-red-500/20 text-red-300 px-2.5 py-0.5 rounded-full border border-red-500/30">
                {agent.role}
              </span>
            </h3>
            <p className="text-[11px] text-zinc-400 font-mono truncate max-w-[200px] md:max-w-md">{agent.specialty}</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-1.5 bg-zinc-900/90 px-3 py-1.5 rounded-lg border border-zinc-800">
            <Cpu className="w-3.5 h-3.5 text-red-500" />
            {agent.model}
          </span>
          <span className="flex items-center gap-1.5 bg-emerald-950/40 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            Criptografado
          </span>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 bg-[#050507] border-x border-zinc-800/80 p-4 md:p-6 overflow-y-auto space-y-6 custom-scrollbar">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 md:gap-4 max-w-3xl ${
              m.role === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 shadow-md ${
                m.role === 'user'
                  ? 'bg-gradient-to-br from-red-600 to-red-800 text-white shadow-red-950/50 border border-red-500/40'
                  : 'bg-zinc-900 border border-zinc-700 text-red-400 shadow-black'
              }`}
            >
              {m.role === 'user' ? <User className="w-4 h-4" /> : agent.avatar}
            </div>

            <div className={`group relative space-y-1.5 max-w-[85%] md:max-w-[75%]`}>
              <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 px-1">
                <span>{m.role === 'user' ? 'Você (Operador)' : agent.name}</span>
                <span>•</span>
                <span>{m.timestamp}</span>
              </div>

              <div
                className={`p-4 md:p-5 rounded-2xl text-sm leading-relaxed shadow-xl ${
                  m.role === 'user'
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white rounded-tr-none border border-red-500/30'
                    : 'bg-[#0b0b0f] border border-zinc-800 text-zinc-100 rounded-tl-none shadow-2xl'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{m.content}</div>

                {m.role === 'assistant' && (
                  <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between opacity-0 group-hover:opacity-150 transition-opacity">
                    <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                      <Flame className="w-3 h-3 text-red-500" /> LOID NEXUS AI
                    </span>
                    <button
                      onClick={() => copyToClipboard(m.content, idx)}
                      className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center gap-1 text-[11px] font-mono"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-zinc-400 text-xs font-mono bg-[#0b0b0f] border border-zinc-800/80 p-4 rounded-2xl max-w-xs shadow-xl animate-pulse">
            <div className="w-8 h-8 rounded-xl bg-red-950/50 border border-red-500/30 flex items-center justify-center">
              <RefreshCw className="w-4 h-4 animate-spin text-red-500" />
            </div>
            <div>
              <p className="font-bold text-white">{agent.name} pensando...</p>
              <p className="text-[10px] text-zinc-500">Processando via AI Router</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Starter Chips (Shown when few messages) */}
      {messages.length <= 2 && (
        <div className="bg-[#0b0b0f] px-4 py-3 border-x border-zinc-800/80 flex items-center gap-2 overflow-x-auto custom-scrollbar">
          <span className="text-[10px] font-mono text-zinc-500 uppercase shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-red-500" /> Sugestões:
          </span>
          {starterPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-red-950/40 hover:border-red-500/40 border border-zinc-800 text-xs text-zinc-300 hover:text-white whitespace-nowrap transition-all shadow-sm"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input Bar */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="bg-[#0b0b0f] border border-zinc-800 rounded-b-2xl p-3 md:p-4 flex items-center gap-3 shadow-2xl">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder={`Digite sua ordem para ${agent.name} (Enter para enviar)...`}
          className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors resize-none max-h-32"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-red-950/50 border border-red-500/40 transition-all disabled:opacity-50 shrink-0"
        >
          <span className="hidden sm:inline">Enviar</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
