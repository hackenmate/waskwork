import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Film, Pause, Play, RotateCcw, Scale } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { VIDEO_STORYBOARD_SEGMENTS } from '../data/siteData';
import { PageId } from '../types';

interface InicioPageProps {
  onNavigate: (page: PageId) => void;
}

export const InicioPage: React.FC<InicioPageProps> = ({ onNavigate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= 60) {
          setIsPlaying(false);
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentSegmentIndex = Math.min(
    VIDEO_STORYBOARD_SEGMENTS.length - 1,
    Math.floor(elapsedSeconds / 15)
  );
  const currentSegment = VIDEO_STORYBOARD_SEGMENTS[currentSegmentIndex];

  const handleTogglePlay = () => {
    if (elapsedSeconds >= 60) {
      setElapsedSeconds(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setElapsedSeconds(0);
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleGo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <PageHeader
        title="¿Cautelar o condena adelantada? La prisión preventiva en el Perú"
        subtitle="Análisis académico sobre el equilibrio entre la eficacia del proceso penal y la presunción de inocencia."
      />

      <section className="bg-white py-14 md:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473] mb-2">
                Introducción
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428] leading-snug [text-wrap:balance]">
                Una medida excepcional bajo escrutinio constitucional
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#2C3338] leading-relaxed">
              <p>
                La prisión preventiva es la medida coercitiva personal más gravosa del proceso penal
                peruano, pues priva de libertad a una persona antes de que exista una sentencia
                condenatoria firme.
              </p>
              <p>
                Este proyecto universitario analiza sus fundamentos constitucionales, los requisitos
                estrictos que exige la ley y el riesgo de que su aplicación desproporcionada opere en
                la práctica como una pena anticipada.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleGo('justificacion')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#4B6473] hover:bg-[#384C58] text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap"
              >
                <span>Ver justificación</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleGo('recurso')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-white hover:bg-slate-50 text-[#1F2428] border border-slate-300 text-sm font-medium rounded-md transition-colors whitespace-nowrap"
              >
                <Scale className="w-4 h-4 text-[#4B6473]" />
                <span>Juego: Tú eres el juez</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#1F2428] text-white rounded-lg overflow-hidden border border-slate-700 shadow-sm">
              <div className="px-5 py-3.5 bg-[#2C3338] border-b border-slate-700 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                  <Film className="w-4 h-4 text-slate-300" />
                  <span>Video de 60 segundos — Síntesis audiovisual</span>
                </div>
                <span className="font-mono text-xs tabular-nums text-slate-300">
                  {formatTime(elapsedSeconds)} / 01:00
                </span>
              </div>

              <div className="aspect-video px-6 sm:px-10 py-8 flex flex-col justify-between bg-gradient-to-br from-[#1F2428] via-[#252D33] to-[#2F3F4A]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-slate-300 tabular-nums">
                    Bloque {currentSegment.id} de 4 · {currentSegment.range}
                  </span>
                  <span className="text-xs text-slate-300">
                    [Espacio para video de 60 segundos]
                  </span>
                </div>

                <div className="my-auto py-4 max-w-xl">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug mb-3">
                    {currentSegment.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {currentSegment.caption}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#7A9BB0] transition-all duration-300"
                      style={{ width: `${(elapsedSeconds / 60) * 100}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-[#4B6473] hover:bg-[#5B7788] text-white text-xs sm:text-sm font-medium rounded transition-colors"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="w-4 h-4" />
                            <span>Pausar guion</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            <span>{elapsedSeconds >= 60 ? 'Reproducir de nuevo' : 'Reproducir guion 60s'}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Reiniciar temporizador de 60 segundos"
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] bg-white/10 hover:bg-white/15 text-slate-200 text-xs sm:text-sm rounded transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reiniciar</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {VIDEO_STORYBOARD_SEGMENTS.map((seg, idx) => (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setElapsedSeconds(idx * 15);
                          }}
                          className={`px-2.5 py-1.5 text-xs font-mono tabular-nums rounded transition-colors ${
                            currentSegmentIndex === idx
                              ? 'bg-white text-[#1F2428] font-semibold'
                              : 'bg-white/10 text-slate-300 hover:bg-white/20'
                          }`}
                        >
                          0{seg.id}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 bg-[#181C20] border-t border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span>Contenedor preparado para incrustar archivo MP4 o enlace de video definitivo de 60 s.</span>
                <span className="font-mono text-slate-400">[Enlace de video pendiente]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F8] py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473] mb-1.5">
                Estructura del sitio
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
                Recorrido temático del proyecto
              </h2>
            </div>
            <p className="text-sm text-[#4B5563]">
              Selecciona una sección para consultar el análisis completo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(
              [
                {
                  id: 'justificacion',
                  num: '01',
                  title: 'Justificación',
                  desc: 'Contexto penitenciario del INPE (37 % procesados en febrero de 2026), objetivo general constitucional y objetivos específicos.',
                },
                {
                  id: 'contenido',
                  num: '02',
                  title: 'Contenido Académico',
                  desc: 'Infografía de 4 pasos, requisitos copulativos del artículo 268, tabla de plazos máximos y revisión cada 6 meses.',
                },
                {
                  id: 'recurso',
                  num: '03',
                  title: 'Recurso multimedia',
                  desc: 'Simulador interactivo "Tú eres el juez" con 3 casos ficticios, evaluación jurídica inmediata y puntaje.',
                },
                {
                  id: 'herramientas',
                  num: '04',
                  title: 'Herramientas IA',
                  desc: 'Registro comparativo de uso, ejemplos y reflexión sobre Claude y Gemini en el proceso de aprendizaje.',
                },
                {
                  id: 'referencias',
                  num: '05',
                  title: 'Referencias',
                  desc: 'Sección dedicada a las fuentes bibliográficas en formato APA 7 correspondientes al PDF adjunto.',
                },
                {
                  id: 'creditos',
                  num: '06',
                  title: 'Créditos',
                  desc: 'Integrantes reales del equipo, roles, desafíos, aprendizajes, contexto académico y formulario de demostración.',
                },
              ] as { id: PageId; num: string; title: string; desc: string }[]
            ).map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleGo(card.id)}
                className="group text-left bg-white border border-slate-200 hover:border-[#4B6473] rounded-lg p-6 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#4B6473] tabular-nums">
                      {card.num}
                    </span>
                    <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-[#4B6473] transition-colors" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1F2428] group-hover:text-[#384C58] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{card.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B6473] group-hover:translate-x-0.5 transition-transform">
                  <span>Explorar sección</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
