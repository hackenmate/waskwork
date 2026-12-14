import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Scale, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import {
  AUDIENCIA_IMAGE,
  INFOGRAPHIC_STEPS,
  PLAZOS_MAXIMOS,
  REQUIREMENTS_268,
} from '../data/siteData';
import { PageId } from '../types';

interface ContenidoAcademicoPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContenidoAcademicoPage: React.FC<ContenidoAcademicoPageProps> = ({ onNavigate }) => {
  const [activeStepId, setActiveStepId] = useState<number>(1);
  const [checkedReqs, setCheckedReqs] = useState<Record<string, boolean>>({
    elementos: true,
    pena: true,
    peligro: true,
  });

  const activeStep =
    INFOGRAPHIC_STEPS.find((step) => step.id === activeStepId) || INFOGRAPHIC_STEPS[0];

  const allRequirementsMet = REQUIREMENTS_268.every((req) => checkedReqs[req.id]);
  const metCount = REQUIREMENTS_268.filter((req) => checkedReqs[req.id]).length;

  const toggleReq = (id: string) => {
    setCheckedReqs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <PageHeader
        title="Contenido Académico"
        subtitle="Procedimiento, presupuestos materiales del artículo 268, plazos máximos y control periódico."
      />

      <section className="bg-white py-14 md:py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
              Marco procesal penal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428] leading-snug [text-wrap:balance]">
              ¿Cómo se tramita la prisión preventiva en el Perú?
            </h2>
            <p className="text-base text-[#2C3338] leading-relaxed">
              La imposición de la prisión preventiva exige un procedimiento oral y contradictorio
              ante el juez competente. No opera de forma automática ni depende únicamente de la
              gravedad del hecho investigado: requiere motivación estricta y verificación conjunta
              de presupuestos legales.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#F5F7F8]">
              <SafeImage
                src={AUDIENCIA_IMAGE}
                alt="Sala de audiencias penales en el Perú"
                className="w-full h-64 sm:h-72 object-cover"
                fallbackLabel="Sala de audiencias penales"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#4B5563] font-serif italic">
              Fig. 2 — Escenario de audiencia oral y contradictoria en el proceso penal peruano.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F8] py-14 md:py-18 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473] mb-2">
              Infografía en 4 pasos
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428] leading-snug">
              Ruta procesal desde el requerimiento hasta la apelación
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Selecciona cada etapa para revisar el alcance procesal y los intervinientes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {INFOGRAPHIC_STEPS.map((step) => {
              const isSelected = step.id === activeStepId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  className={`text-left p-5 rounded-lg border transition-colors ${
                    isSelected
                      ? 'bg-[#4B6473] text-white border-[#384C58]'
                      : 'bg-white text-[#1F2428] border-slate-200 hover:border-[#4B6473]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-sm font-bold tabular-nums ${
                        isSelected ? 'text-white' : 'text-[#4B6473]'
                      }`}
                    >
                      Paso {step.number}
                    </span>
                    <span
                      className={`text-xs ${isSelected ? 'text-slate-200' : 'text-[#6B7280]'}`}
                    >
                      {isSelected ? 'Activo' : 'Ver detalle'}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-1.5">{step.title}</h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-slate-100' : 'text-[#4B5563]'
                    }`}
                  >
                    {step.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="font-mono text-xs font-semibold text-[#4B6473] uppercase tracking-wider">
                Etapa {activeStep.number} · {activeStep.actor}
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#1F2428]">{activeStep.title}</h3>
              <p className="text-base text-[#2C3338] leading-relaxed">{activeStep.detail}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeStepId === 1}
                onClick={() => setActiveStepId((prev) => Math.max(1, prev - 1))}
                className="px-4 py-2 min-h-[40px] text-xs font-medium rounded border border-slate-300 text-[#1F2428] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              <button
                type="button"
                disabled={activeStepId === 4}
                onClick={() => setActiveStepId((prev) => Math.min(4, prev + 1))}
                className="px-4 py-2 min-h-[40px] text-xs font-medium rounded bg-[#1F2428] text-white hover:bg-[#2C3338] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-18 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473] mb-2">
              Artículo 268 del Código Procesal Penal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428] leading-snug">
              Requisitos materiales: deben concurrir todos a la vez
            </h2>
            <p className="mt-2 text-base text-[#2C3338] leading-relaxed">
              Los tres presupuestos son copulativos. Si falta aunque sea uno de ellos, el juez no
              puede dictar prisión preventiva. Haz clic en cada requisito para comprobar el efecto
              de su ausencia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {REQUIREMENTS_268.map((req) => {
              const active = checkedReqs[req.id];
              return (
                <button
                  key={req.id}
                  type="button"
                  onClick={() => toggleReq(req.id)}
                  className={`text-left p-6 rounded-lg border transition-colors flex flex-col justify-between gap-4 ${
                    active
                      ? 'bg-[#F5F7F8] border-[#4B6473]'
                      : 'bg-white border-slate-200 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#4B6473]">
                        {req.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          active ? 'text-[#0F766E]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {active ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Acreditado</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>Ausente</span>
                          </>
                        )}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1F2428]">{req.title}</h3>
                    <p className="text-sm text-[#2C3338] leading-relaxed">{req.summary}</p>
                  </div>
                  <p className="pt-3 border-t border-slate-200 text-xs text-[#4B5563]">
                    {req.legalNote}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            className={`p-5 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
              allRequirementsMet
                ? 'bg-[#1F2428] text-white border-slate-700'
                : 'bg-[#FEF2F2] text-[#7F1D1D] border-[#FECACA]'
            }`}
          >
            <div className="flex items-start sm:items-center gap-3">
              {allRequirementsMet ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
              ) : (
                <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5 sm:mt-0" />
              )}
              <div>
                <p className="text-sm font-bold">
                  {allRequirementsMet
                    ? 'Resultado: Concurren los 3 requisitos del artículo 268'
                    : 'Resultado: No procede la prisión preventiva'}
                </p>
                <p
                  className={`text-xs sm:text-sm mt-0.5 ${
                    allRequirementsMet ? 'text-slate-300' : 'text-[#991B1B]'
                  }`}
                >
                  {allRequirementsMet
                    ? 'Al acreditarse los tres presupuestos simultáneamente y superar el test de proporcionalidad, la medida cautelar puede evaluarse como procedente.'
                    : `Solo se cumplen ${metCount} de 3 requisitos. Como la concurrencia es obligatoria y simultánea, falta sustento legal para dictar la medida.`}
                </p>
              </div>
            </div>
            <span className="font-mono text-sm font-semibold tabular-nums shrink-0">
              {metCount} / 3 presentes
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F8] py-14 md:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473] mb-2">
              Límites temporales legales
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
              Plazos máximos sin prolongaciones y control periódico
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#4B6473] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-semibold">Tipo de proceso</th>
                    <th className="py-4 px-5 font-semibold">Plazo máximo sin prolongaciones</th>
                    <th className="py-4 px-5 font-semibold">Alcance procesal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm text-[#2C3338]">
                  {PLAZOS_MAXIMOS.map((row) => (
                    <tr key={row.tipoProceso} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-[#1F2428]">{row.tipoProceso}</td>
                      <td className="py-4 px-5 font-mono font-bold text-[#4B6473] tabular-nums whitespace-nowrap">
                        {row.plazoMaximo}
                      </td>
                      <td className="py-4 px-5 text-[#4B5563]">{row.observacion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#1F2428] text-white rounded-lg p-6 sm:p-8 border border-slate-700 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <Clock className="w-6 h-6 text-[#8FB0C2] shrink-0 mt-1" />
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl sm:text-2xl font-bold">
                  Revisión de oficio cada 6 meses
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  El juzgado tiene la obligación de revisar de oficio la medida de prisión
                  preventiva cada <span className="font-mono font-semibold text-white">6 meses</span>{' '}
                  para verificar si subsisten los motivos que determinaron su imposición o si
                  corresponde sustituirla por una medida menos restrictiva.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onNavigate('recurso');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#4B6473] hover:bg-[#5B7788] text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Scale className="w-4 h-4" />
              <span>Ir a Recurso multimedia</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
