import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Scale, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { JUDICIAL_CASES } from '../data/siteData';

type Decision = 'procede' | 'no_procede';

export const RecursoMultimediaPage: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Decision>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentCase = JUDICIAL_CASES[currentIndex];
  const currentAnswer = answers[currentCase.id];
  const isAnswered = currentAnswer !== undefined;
  const isCorrect = isAnswered && currentAnswer === currentCase.correctDecision;

  const score = JUDICIAL_CASES.reduce((acc, item) => {
    return acc + (answers[item.id] === item.correctDecision ? 1 : 0);
  }, 0);

  const handleDecision = (decision: Decision) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentCase.id]: decision }));
  };

  const handleNext = () => {
    if (currentIndex < JUDICIAL_CASES.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <div>
      <PageHeader
        title="Recurso multimedia"
        subtitle='Juego educativo interactivo "Tú eres el juez": evalúa 3 casos ficticios según el artículo 268 del Código Procesal Penal.'
      />

      <section className="bg-[#F5F7F8] py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
            <div className="bg-[#1F2428] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-[#8FB0C2]" />
                <span className="font-serif text-lg font-bold">Tú eres el juez</span>
              </div>
              <div className="flex items-center gap-4 text-xs sm:text-sm font-mono tabular-nums">
                <span className="text-slate-300">
                  {showSummary
                    ? 'Evaluación completada'
                    : `Caso ${currentIndex + 1} de ${JUDICIAL_CASES.length}`}
                </span>
                <span className="px-3 py-1 bg-[#4B6473] rounded text-white font-semibold">
                  Puntaje: {score} / {JUDICIAL_CASES.length}
                </span>
              </div>
            </div>

            {!showSummary ? (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2 pb-5 border-b border-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                    Expediente académico simulado (caso ficticio)
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
                    {currentCase.title}
                  </h2>
                </div>

                <dl className="grid grid-cols-1 gap-4 text-sm sm:text-base">
                  <div className="p-4 rounded-md bg-[#F5F7F8] border border-slate-200">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B6473] mb-1">
                      Hecho imputado
                    </dt>
                    <dd className="text-[#1F2428]">{currentCase.offense}</dd>
                  </div>

                  <div className="p-4 rounded-md bg-[#F5F7F8] border border-slate-200">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B6473] mb-1">
                      Prognosis de sanción probable
                    </dt>
                    <dd className="text-[#1F2428] font-medium">{currentCase.probableSentence}</dd>
                  </div>

                  <div className="p-4 rounded-md bg-[#F5F7F8] border border-slate-200">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B6473] mb-1">
                      Elementos de convicción presentados
                    </dt>
                    <dd className="text-[#2C3338] leading-relaxed">
                      {currentCase.convictionElements}
                    </dd>
                  </div>

                  <div className="p-4 rounded-md bg-[#F5F7F8] border border-slate-200">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B6473] mb-1">
                      Peligro procesal y arraigo
                    </dt>
                    <dd className="text-[#2C3338] leading-relaxed">
                      {currentCase.proceduralRisk}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <p className="text-sm font-semibold text-[#1F2428] mb-3">
                    Como juez de investigación preparatoria, ¿dictas prisión preventiva?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleDecision('procede')}
                      className={`px-6 py-3.5 min-h-[48px] rounded-md text-sm font-semibold border transition-colors ${
                        isAnswered
                          ? currentCase.correctDecision === 'procede'
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                            : currentAnswer === 'procede'
                              ? 'bg-red-50 border-red-600 text-red-900'
                              : 'bg-slate-50 border-slate-200 text-slate-400'
                          : 'bg-[#4B6473] hover:bg-[#384C58] border-[#4B6473] text-white cursor-pointer'
                      }`}
                    >
                      Procede
                    </button>

                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleDecision('no_procede')}
                      className={`px-6 py-3.5 min-h-[48px] rounded-md text-sm font-semibold border transition-colors ${
                        isAnswered
                          ? currentCase.correctDecision === 'no_procede'
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                            : currentAnswer === 'no_procede'
                              ? 'bg-red-50 border-red-600 text-red-900'
                              : 'bg-slate-50 border-slate-200 text-slate-400'
                          : 'bg-[#1F2428] hover:bg-[#2C3338] border-[#1F2428] text-white cursor-pointer'
                      }`}
                    >
                      No procede
                    </button>
                  </div>
                </div>

                {isAnswered && (
                  <div
                    className={`p-5 sm:p-6 rounded-lg border space-y-3 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-red-50 border-red-300 text-red-950'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-base">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                          <span>Resolución acertada</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-red-700 shrink-0" />
                          <span>Resolución discordante con el artículo 268</span>
                        </>
                      )}
                    </div>

                    <p className="text-xs font-mono font-semibold uppercase tracking-wider">
                      Criterio determinante: {currentCase.keyArticleNote}
                    </p>

                    <p className="text-sm sm:text-base leading-relaxed">{currentCase.explanation}</p>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#1F2428] hover:bg-[#2C3338] text-white text-sm font-medium rounded-md transition-colors"
                      >
                        <span>
                          {currentIndex < JUDICIAL_CASES.length - 1
                            ? 'Siguiente caso'
                            : 'Ver resultado final'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="text-center space-y-2 pb-6 border-b border-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                    Resultado de la simulación judicial
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2428]">
                    Puntaje obtenido: <span className="font-mono tabular-nums">{score} / 3</span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#4B5563] max-w-xl mx-auto">
                    {score === 3
                      ? 'Aplicaste correctamente la concurrencia copulativa de los tres requisitos del artículo 268 en los tres casos ficticios.'
                      : 'Revisa los fundamentos de cada caso ficticio para reforzar cuándo concurren simultáneamente los tres presupuestos de la prisión preventiva.'}
                  </p>
                </div>

                <div className="space-y-3">
                  {JUDICIAL_CASES.map((item) => {
                    const userChoice = answers[item.id];
                    const correct = userChoice === item.correctDecision;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-lg bg-[#F5F7F8] border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="font-semibold text-sm text-[#1F2428]">{item.title}</p>
                          <p className="text-xs text-[#4B5563]">{item.keyArticleNote}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {correct ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Correcto</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-800">
                              <XCircle className="w-4 h-4" />
                              <span>
                                Correcto era:{' '}
                                {item.correctDecision === 'procede' ? 'Procede' : 'No procede'}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#4B6473] hover:bg-[#384C58] text-white text-sm font-medium rounded-md transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reiniciar juego</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
