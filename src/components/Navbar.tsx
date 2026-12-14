import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (isActive: boolean) =>
    `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
      isActive
        ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-white'
        : 'text-white/85 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#4B6473] text-white border-b border-white/15 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleSelectPage('inicio')}
          className="text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          EFINAL
        </button>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => handleSelectPage('inicio')}
            className={navLinkClass(activePage === 'inicio')}
          >
            Inicio
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('justificacion')}
            className={navLinkClass(activePage === 'justificacion')}
          >
            Justificación
          </button>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleSelectPage('contenido')}
                className={navLinkClass(activePage === 'contenido' || activePage === 'recurso')}
              >
                Contenido Académico
              </button>
              <button
                type="button"
                aria-label="Abrir submenú de Contenido Académico"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="p-1.5 text-white/85 hover:text-white transition-colors rounded focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-[#1F2428] border border-white/15 rounded-md shadow-xl py-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectPage('contenido')}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors whitespace-nowrap ${
                      activePage === 'contenido'
                        ? 'bg-[#4B6473] text-white font-medium'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    Contenido Académico
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectPage('recurso')}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors whitespace-nowrap ${
                      activePage === 'recurso'
                        ? 'bg-[#4B6473] text-white font-medium'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    Recurso multimedia
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelectPage('herramientas')}
            className={navLinkClass(activePage === 'herramientas')}
          >
            Herramientas IA
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('referencias')}
            className={navLinkClass(activePage === 'referencias')}
          >
            Referencias
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('creditos')}
            className={navLinkClass(activePage === 'creditos')}
          >
            Créditos
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:bg-white/10 rounded transition-colors focus-visible:outline-2 focus-visible:outline-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="lg:hidden bg-[#2C3338] border-t border-white/10 px-4 py-3 space-y-1"
        >
          {(
            [
              { id: 'inicio', label: 'Inicio' },
              { id: 'justificacion', label: 'Justificación' },
              { id: 'contenido', label: 'Contenido Académico' },
              { id: 'recurso', label: 'Recurso multimedia (Submenú)' },
              { id: 'herramientas', label: 'Herramientas IA' },
              { id: 'referencias', label: 'Referencias' },
              { id: 'creditos', label: 'Créditos' },
            ] as { id: PageId; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectPage(item.id)}
              className={`w-full text-left px-3 py-3 min-h-[44px] rounded text-sm font-medium transition-colors ${
                item.id === 'recurso' ? 'pl-6 ' : ''
              }${
                activePage === item.id
                  ? 'bg-[#4B6473] text-white'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
