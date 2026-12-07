import React, { useState } from 'react';
import { X, Check, Copy, Terminal, FileCode, Info } from 'lucide-react';

interface LocalConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocalConfigModal: React.FC<LocalConfigModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'package' | 'tailwind' | 'postcss' | 'css'>('tailwind');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const filesContent = {
    package: `{
  "name": "fotostudio-ecommerce",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@google/genai": "^2.0.0",
    "lucide-react": "^0.577.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.4.0",
    "vite": "^5.2.0"
  }
}`,
    tailwind: `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0effe',
          500: '#0284c7',
          600: '#0369a1',
          700: '#075985',
        }
      }
    },
  },
  plugins: [],
};`,
    postcss: `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};`,
    css: `@tailwind base;
@tailwind components;
@tailwind utilities;

/* Personalizaciones globales */
body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: #020617;
  color: #f8fafc;
}

code, pre, .font-mono {
  font-family: 'JetBrains Mono', monospace;
}`
  };

  const handleCopy = (key: 'package' | 'tailwind' | 'postcss' | 'css') => {
    navigator.clipboard.writeText(filesContent[key]);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Archivos de Configuración Local (Tailwind 3.4 + PostCSS)
              </h2>
              <p className="text-xs text-slate-400">
                Estructura lista para exportar a tu proyecto local con Vite / PostCSS / npm
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info notice about runtime preview */}
        <div className="px-6 pt-4">
          <div className="p-3 bg-sky-950/40 border border-sky-800/60 rounded-xl flex items-start gap-2.5 text-xs text-sky-200">
            <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <span>
              <strong>Nota de entorno:</strong> En esta vista interactiva web, el motor de Tailwind opera en el navegador para renderizar tus fuentes (<em>Plus Jakarta Sans</em> y <em>JetBrains Mono</em>) y los marcos #FFFFFF sin necesidad de compilar con un servidor Node.js. Si vas a descargar y ejecutar el proyecto en tu máquina con <code>npm run dev</code>, utiliza los siguientes 4 archivos creados a continuación.
            </span>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="px-6 pt-4 flex gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('tailwind')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'tailwind'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>tailwind.config.js</span>
          </button>

          <button
            onClick={() => setActiveTab('postcss')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'postcss'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>postcss.config.js</span>
          </button>

          <button
            onClick={() => setActiveTab('css')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'css'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>index.css</span>
          </button>

          <button
            onClick={() => setActiveTab('package')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'package'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>package.json</span>
          </button>
        </div>

        {/* Code Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950 font-mono text-xs">
          <div className="relative rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-inner">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-[11px] text-slate-400">
              <span>Ruta de archivo: <strong className="text-slate-200">/{activeTab === 'css' ? 'src/index.css' : activeTab === 'tailwind' ? 'tailwind.config.js' : activeTab === 'postcss' ? 'postcss.config.js' : 'package.json'}</strong></span>
              
              <button
                onClick={() => handleCopy(activeTab)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium transition shadow-sm"
              >
                {copiedKey === activeTab ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar archivo</span>
                  </>
                )}
              </button>
            </div>

            <pre className="text-slate-200 overflow-x-auto whitespace-pre leading-relaxed select-all">
              {filesContent[activeTab]}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Comando de instalación local: <code className="text-sky-300 font-mono bg-slate-800 px-2 py-0.5 rounded">npm install -D tailwindcss@^3.4 postcss autoprefixer</code></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
