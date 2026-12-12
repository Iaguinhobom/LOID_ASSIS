import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const replacements = [
  {
    file: 'src/App.tsx',
    from: 'className="flex bg-[#030304] text-white min-h-screen font-sans selection:bg-red-500 selection:text-white overflow-x-hidden"',
    to: 'className="nexus-shell flex bg-[#030304] text-white min-h-screen font-sans selection:bg-red-500 selection:text-white overflow-x-hidden"',
  },
  {
    file: 'src/App.tsx',
    from: '<main className="flex-1 overflow-y-auto p-4 md:p-0">',
    to: '<main className="nexus-main flex-1 overflow-y-auto p-4 md:p-0">',
  },
  {
    file: 'src/components/Header.tsx',
    from: '<header className="h-16 bg-[#09090b]/90',
    to: '<header className="nexus-topbar h-16 bg-[#09090b]/90',
  },
  {
    file: 'src/components/Sidebar.tsx',
    from: '      <aside className={`\n        fixed inset-y-0 left-0',
    to: '      <aside className={`\n        nexus-sidebar fixed inset-y-0 left-0',
  },
  {
    file: 'src/components/views/DashboardView.tsx',
    from: '<div className="p-8 space-y-8 max-w-7xl mx-auto">',
    to: '<div className="nexus-page p-8 space-y-8 max-w-7xl mx-auto">',
  },
  {
    file: 'src/components/views/DashboardView.tsx',
    from: '<div className="relative overflow-hidden rounded-2xl bg-gradient-to-r',
    to: '<div className="nexus-hero relative overflow-hidden rounded-2xl bg-gradient-to-r',
  },
];

const changes = new Map();
for (const item of replacements) {
  const fullPath = path.join(root, item.file);
  if (!fs.existsSync(fullPath)) throw new Error(`Arquivo não encontrado: ${item.file}`);
  const current = changes.has(item.file) ? changes.get(item.file) : fs.readFileSync(fullPath, 'utf8');
  if (current.includes(item.to)) {
    changes.set(item.file, current);
    continue;
  }
  if (!current.includes(item.from)) throw new Error(`Não encontrei o trecho esperado em ${item.file}. Nenhuma alteração foi gravada.`);
  changes.set(item.file, current.replace(item.from, item.to));
}

const cssPath = path.join(root, 'src/index.css');
if (!fs.existsSync(cssPath)) throw new Error('Arquivo src/index.css não encontrado.');
const existingCss = fs.readFileSync(cssPath, 'utf8');
if (!existingCss.includes('/* LOID NEXUS REDESIGN */') && existingCss.trim() !== '@import "tailwindcss";') {
  throw new Error('src/index.css já contém personalizações. Para evitar sobrescrever trabalho existente, mescle o CSS de redesign manualmente. Nenhuma alteração foi gravada.');
}
const css = fs.readFileSync(path.join(root, 'loid-nexus-redesign.css'), 'utf8');

for (const [relative, content] of changes) fs.writeFileSync(path.join(root, relative), content);
fs.writeFileSync(cssPath, `/* LOID NEXUS REDESIGN */\n${css}`);
console.log(`Design aplicado. Arquivos atualizados: ${[...changes.keys(), 'src/index.css'].join(', ')}`);
