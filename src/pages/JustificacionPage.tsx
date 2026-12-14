import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { JUSTIFICACION_IMAGE } from '../data/siteData';

export const JustificacionPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Justificación"
        subtitle="Fundamento social, penitenciario y constitucional de la investigación."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-lg overflow-hidden border border-slate-200 bg-[#F5F7F8]">
              <SafeImage
                src={JUSTIFICACION_IMAGE}
                alt="Balanza de la justicia y códigos legales peruanos sobre escritorio de biblioteca"
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
                fallbackLabel="Marco constitucional y análisis documental"
              />
            </div>
            <p className="mt-3 text-xs text-[#4B5563] font-serif italic">
              Fig. 1 — Marco normativo y bibliográfico sobre la prisión preventiva y la presunción de
              inocencia en el Perú.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="bg-[#1F2428] text-white rounded-lg p-6 sm:p-8 border border-slate-700">
              <p className="text-xs font-medium uppercase tracking-widest text-slate-300 mb-3">
                Contexto penitenciario · INPE
              </p>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-5">
                <span className="font-mono text-4xl sm:text-5xl font-bold text-white tabular-nums">
                  37 %
                </span>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  En febrero de 2026, el 37 % de la población penitenciaria en el Perú se encontraba
                  en calidad de procesada, es decir, privada de libertad sin condena firme, según
                  registros del Instituto Nacional Penitenciario (INPE).
                </p>
              </div>
            </div>

            <div className="space-y-4 pb-6 border-b border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                Objetivo general
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428] leading-snug [text-wrap:balance]">
                Analizar la prisión preventiva frente a la presunción de inocencia
              </h2>
              <p className="text-base text-[#2C3338] leading-relaxed">
                Examinar críticamente la aplicación de la prisión preventiva en el ordenamiento
                jurídico peruano en contraste con el derecho fundamental a la presunción de
                inocencia reconocido en la Constitución Política del Perú (artículo 2, inciso 24,
                literal e), según el cual toda persona es considerada inocente mientras no se haya
                declarado judicialmente su responsabilidad.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                Objetivos específicos
              </p>
              <div className="grid grid-cols-1 gap-4">
                {[
                  {
                    num: '01',
                    title: 'Explicar requisitos y plazos',
                    desc: 'Detallar los presupuestos materiales concurrentes del artículo 268 del Código Procesal Penal, el procedimiento de audiencia y los plazos máximos legales.',
                  },
                  {
                    num: '02',
                    title: 'Identificar riesgos de pena anticipada',
                    desc: 'Reconocer los factores que desnaturalizan la finalidad cautelar de la medida y la convierten en un adelanto de sanción incompatible con el debido proceso.',
                  },
                  {
                    num: '03',
                    title: 'Proponer mejoras',
                    desc: 'Plantear criterios y buenas prácticas orientadas a fortalecer la motivación judicial, el control periódico y el uso proporcional de medidas alternativas.',
                  },
                ].map((obj) => (
                  <div
                    key={obj.num}
                    className="p-5 rounded-lg bg-[#F5F7F8] border border-slate-200 flex items-start gap-4"
                  >
                    <span className="font-mono text-sm font-semibold text-[#4B6473] tabular-nums pt-0.5">
                      {obj.num}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-[#1F2428]">{obj.title}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">{obj.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
