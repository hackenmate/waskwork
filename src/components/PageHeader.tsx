import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/siteData';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative bg-[#1F2428] overflow-hidden border-b border-slate-700/40">
      {!imgError ? (
        <img
          src={HERO_BANNER_IMAGE}
          alt="Ilustración editorial de sala judicial peruana y balanza de la justicia"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2C3338] via-[#1F2428] to-[#384C58] flex items-center justify-end pr-12 opacity-40">
          <Scale className="w-40 h-40 text-white/15" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1F2428]/70 via-[#242D34]/75 to-[#1F2428]/90"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-center">
        <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-slate-300 mb-4">
          Gestión del Aprendizaje y Cultura Digital · Universidad Continental
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white leading-tight tracking-tight max-w-4xl mx-auto [text-wrap:balance]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
