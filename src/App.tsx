/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ContenidoAcademicoPage } from './pages/ContenidoAcademicoPage';
import { CreditosPage } from './pages/CreditosPage';
import { HerramientasIAPage } from './pages/HerramientasIAPage';
import { InicioPage } from './pages/InicioPage';
import { JustificacionPage } from './pages/JustificacionPage';
import { RecursoMultimediaPage } from './pages/RecursoMultimediaPage';
import { ReferenciasPage } from './pages/ReferenciasPage';
import { PageId } from './types';

const VALID_PAGES: PageId[] = [
  'inicio',
  'justificacion',
  'contenido',
  'recurso',
  'herramientas',
  'referencias',
  'creditos',
];

function getInitialPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'inicio';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getInitialPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2428]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'inicio' && <InicioPage onNavigate={handleNavigate} />}
        {activePage === 'justificacion' && <JustificacionPage />}
        {activePage === 'contenido' && <ContenidoAcademicoPage onNavigate={handleNavigate} />}
        {activePage === 'recurso' && <RecursoMultimediaPage />}
        {activePage === 'herramientas' && <HerramientasIAPage />}
        {activePage === 'referencias' && <ReferenciasPage />}
        {activePage === 'creditos' && <CreditosPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
