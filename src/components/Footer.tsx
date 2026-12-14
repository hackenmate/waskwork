import React from 'react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1F2428] text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 pb-8 border-b border-slate-800">
          <div className="max-w-md space-y-2">
            <p className="text-base font-semibold text-white tracking-tight">EFINAL</p>
            <p className="text-sm text-slate-300 leading-relaxed">
              ¿Cautelar o condena adelantada? La prisión preventiva en el Perú
            </p>
            <p className="text-xs text-slate-400">
              Curso: Gestión del Aprendizaje y Cultura Digital · Universidad Continental
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2.5 text-sm">
            {(
              [
                { id: 'inicio', label: 'Inicio' },
                { id: 'justificacion', label: 'Justificación' },
                { id: 'contenido', label: 'Contenido Académico' },
                { id: 'recurso', label: 'Recurso multimedia' },
                { id: 'herramientas', label: 'Herramientas IA' },
                { id: 'referencias', label: 'Referencias' },
                { id: 'creditos', label: 'Créditos' },
              ] as { id: PageId; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="text-left text-slate-300 hover:text-white transition-colors py-1"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
          <p>Proyecto académico universitario sin fines comerciales.</p>
          <p>Universidad Continental · Gestión del Aprendizaje y Cultura Digital</p>
        </div>
      </div>
    </footer>
  );
};
