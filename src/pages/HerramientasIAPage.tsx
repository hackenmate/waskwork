import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { AI_TOOLS_ROWS } from '../data/siteData';

export const HerramientasIAPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Herramientas IA"
        subtitle="Uso responsable y crítico de inteligencia artificial generativa en el desarrollo del proyecto académico."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
              Registro de cultura digital
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
              Tabla comparativa de herramientas empleadas
            </h2>
            <p className="text-base text-[#2C3338] leading-relaxed">
              Esta matriz resume el apoyo metodológico de Claude y Gemini durante la preparación
              del sitio web. El apartado de reflexión mantiene el espacio reservado{' '}
              <span className="font-mono text-sm text-[#1F2428] font-medium">
                [experiencia real]
              </span>{' '}
              para consignar únicamente la vivencia auténtica del equipo.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr className="bg-[#4B6473] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-semibold w-36">Herramienta</th>
                    <th className="py-4 px-5 font-semibold w-1/4">Uso</th>
                    <th className="py-4 px-5 font-semibold w-1/3">Ejemplo</th>
                    <th className="py-4 px-5 font-semibold">Reflexión</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm text-[#2C3338] align-top">
                  {AI_TOOLS_ROWS.map((row) => (
                    <tr key={row.tool} className="hover:bg-slate-50 transition-colors">
                      <td className="py-5 px-5 font-serif text-lg font-bold text-[#1F2428]">
                        {row.tool}
                      </td>
                      <td className="py-5 px-5 leading-relaxed">{row.usage}</td>
                      <td className="py-5 px-5 leading-relaxed text-[#4B5563]">{row.example}</td>
                      <td className="py-5 px-5">
                        <div className="p-3.5 rounded bg-[#F5F7F8] border border-slate-200 font-mono text-xs sm:text-sm text-[#1F2428]">
                          {row.reflection}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#1F2428] text-white rounded-lg p-6 sm:p-8 border border-slate-700 space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-slate-300">
              Criterio ético académico
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold">
              Verificación humana sobre fuentes normativas
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              Todo contenido jurídico generado o estructurado con apoyo de inteligencia artificial
              debe contrastarse directamente con la Constitución Política del Perú, el Código
              Procesal Penal y las fuentes oficiales del PDF del curso antes de su publicación final.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
