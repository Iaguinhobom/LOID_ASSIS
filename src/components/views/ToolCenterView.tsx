import React, { useState } from 'react';
import { ToolItem } from '../../types';
import { Wrench, Play, CheckCircle2, Shield, Search, Terminal, ExternalLink, RefreshCw } from 'lucide-react';

interface ToolCenterViewProps {
  tools: ToolItem[];
}

export const ToolCenterView: React.FC<ToolCenterViewProps> = ({ tools }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [testingTool, setTestingTool] = useState<ToolItem | null>(null);
  const [testParam, setTestParam] = useState('');
  const [testResult, setTestResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const categories = ['all', 'Inteligência artificial', 'Pesquisa', 'YouTube', 'Imagens', 'Conversão', 'Desenvolvimento', 'Utilidades'];

  const filteredTools = tools.filter(t => selectedCategory === 'all' || t.category === selectedCategory);

  const handleExecuteTest = async (tool: ToolItem) => {
    setTestingTool(tool);
    setTestResult(null);
  };

  const runApiTest = async () => {
    if (!testingTool) return;
    setLoading(true);
    setTestResult(null);

    try {
      let params = {};
      if (testingTool.id.includes('youtube')) {
        params = { query: testParam || 'LOID NEXUS' };
      } else if (testingTool.id.includes('image')) {
        params = { prompt: testParam || 'Futuristic crimson AI command center' };
      } else if (testingTool.id.includes('http')) {
        params = { url: testParam || 'https://google.com' };
      } else {
        params = { prompt: testParam || 'Teste de adaptador' };
      }

      const res = await fetch('/api/tools/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ toolId: testingTool.id, params }),
      });
      const data = await res.json();
      setTestResult(data);
    } catch (err: any) {
      setTestResult({ success: false, error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Wrench className="w-7 h-7 text-red-500" />
            <span>NEXUS TOOL CENTER (API Hub)</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Central de integrações oficiais ObitoTech e OmegaTech com adaptadores seguros e execução isolada pelo backend.
          </p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat ? 'bg-red-600 text-white shadow' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {cat === 'all' ? 'Todas as Categorias' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map(tool => (
          <div
            key={tool.id}
            className="bg-[#0b0b0f] border border-zinc-800 rounded-xl p-6 flex flex-col justify-between hover:border-red-500/50 transition-all group shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-900"></div>

            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase bg-red-950/50 text-red-300 px-2.5 py-0.5 rounded border border-red-500/30">
                    {tool.provider}
                  </span>
                  <h3 className="font-bold text-white text-base tracking-wide mt-2">{tool.name}</h3>
                </div>
                <span className="px-2 py-1 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {tool.status}
                </span>
              </div>

              <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
                {tool.description}
              </p>

              <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800/80 space-y-1.5 text-[11px] font-mono text-zinc-400">
                <div className="flex items-center justify-between">
                  <span>Categoria:</span>
                  <span className="text-white">{tool.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Método HTTP:</span>
                  <span className="text-red-400 font-bold">{tool.method}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Uso Total:</span>
                  <span className="text-emerald-400 font-bold">{tool.usageCount} chamadas</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[180px]" title={tool.endpoint}>
                {tool.endpoint}
              </span>
              <button
                onClick={() => handleExecuteTest(tool)}
                className="px-3.5 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs font-semibold flex items-center gap-2 border border-red-500/30 transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Testar Adaptador</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Test Modal */}
      {testingTool && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0b0b0f] border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-red-500" />
                  <span>Testar Ferramenta: {testingTool.name}</span>
                </h3>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">{testingTool.endpoint}</p>
              </div>
              <button
                onClick={() => setTestingTool(null)}
                className="text-zinc-400 hover:text-white text-xs font-mono"
              >
                Fechar [✕]
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-400 uppercase">Parâmetro de Entrada (Query / Prompt / URL)</label>
                <input
                  type="text"
                  value={testParam}
                  onChange={(e) => setTestParam(e.target.value)}
                  placeholder="Digite o valor de teste..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={runApiTest}
                  disabled={loading}
                  className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-red-950/50 border border-red-500/40 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Executando pelo Backend...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Executar Chamada Real</span>
                    </>
                  )}
                </button>
              </div>

              {testResult && (
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase">Resultado da Resposta (JSON)</label>
                  <pre className="p-4 rounded-xl bg-black border border-zinc-800 text-emerald-400 font-mono text-xs overflow-x-auto max-h-60">
                    {JSON.stringify(testResult, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
