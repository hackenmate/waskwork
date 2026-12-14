import React, { useState } from 'react';
import { CheckCircle2, MapPin, Send, User } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { PROCESS_CAPTURE_IMAGE, TEAM_MEMBERS } from '../data/siteData';

export const CreditosPage: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      setErrorMsg('Completa tu nombre, correo electrónico y mensaje para probar el formulario.');
      setSubmitted(false);
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
    setNombre('');
    setCorreo('');
    setAsunto('');
    setMensaje('');
  };

  return (
    <div>
      <PageHeader
        title="Créditos"
        subtitle="Integrantes del equipo, roles, aprendizajes, contexto universitario y formulario de demostración."
      />

      <section className="bg-[#2C3338] text-white py-14 md:py-18 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Equipo responsable
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Integrantes del proyecto
            </h2>
            <p className="text-sm text-slate-300">
              Fotografías reales correspondientes a los integrantes del grupo. Los datos académicos
              o enlaces personales no proporcionados se indican entre corchetes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="bg-[#1F2428] border border-slate-700 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#181C20] overflow-hidden border-b border-slate-700">
                  <SafeImage
                    src={member.photoSrc}
                    alt={member.photoAlt}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={member.name}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-white">{member.name}</h3>
                    <div className="text-xs text-slate-300 space-y-1.5 pt-1">
                      <p>
                        <span className="text-slate-400">Carrera:</span>{' '}
                        <span className="font-mono text-slate-200">{member.career}</span>
                      </p>
                      <p>
                        <span className="text-slate-400">Rol:</span>{' '}
                        <span className="font-mono text-slate-200">{member.role}</span>
                      </p>
                      <p>
                        <span className="text-slate-400">Foto con IA:</span>{' '}
                        <span className="font-mono text-slate-200">{member.aiPhotoSlot}</span>
                      </p>
                      <p>
                        <span className="text-slate-400">LinkedIn y redes:</span>{' '}
                        <span className="font-mono text-slate-200">{member.socialLinks}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                    <User className="w-3.5 h-3.5 text-[#8FB0C2]" />
                    <span>Universidad Continental · EFINAL</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-18 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
              Bitácora del equipo
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
              Roles, desafíos y aprendizajes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-[#F5F7F8] border border-slate-200 space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#1F2428]">Roles del equipo</h3>
              <ul className="text-sm text-[#2C3338] space-y-2 leading-relaxed">
                <li>
                  <strong>Jhon Edison Ccorahua Amau:</strong>{' '}
                  <span className="font-mono text-xs">[Rol asignado]</span>
                </li>
                <li>
                  <strong>Rosendo Delgado Aguirre:</strong>{' '}
                  <span className="font-mono text-xs">[Rol asignado]</span>
                </li>
                <li>
                  <strong>[Nombre completo del integrante 3]:</strong>{' '}
                  <span className="font-mono text-xs">[Rol asignado]</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-lg bg-[#F5F7F8] border border-slate-200 space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#1F2428]">Desafíos</h3>
              <p className="text-sm text-[#2C3338] leading-relaxed">
                Sintetizar criterios constitucionales y procesales complejos en formatos digitales
                claros para público universitario, manteniendo fidelidad jurídica frente a la
                brevedad visual requerida.
              </p>
              <p className="font-mono text-xs text-[#4B6473]">
                [Desafíos específicos de coordinación y producción del equipo]
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#F5F7F8] border border-slate-200 space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#1F2428]">Aprendizajes</h3>
              <p className="text-sm text-[#2C3338] leading-relaxed">
                Comprensión práctica de la diferencia entre medida cautelar y pena anticipada, junto
                con el diseño de recursos educativos interactivos y validación crítica de herramientas
                digitales.
              </p>
              <p className="font-mono text-xs text-[#4B6473]">
                [Aprendizajes personales del equipo en el curso]
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F8] py-14 md:py-18 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
              Evidencia del proceso
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
              Capturas de desarrollo
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-video bg-[#1F2428] overflow-hidden border-b border-slate-200">
                <SafeImage
                  src={PROCESS_CAPTURE_IMAGE}
                  alt="Captura de referencia del borrador inicial de EFINAL"
                  className="w-full h-full object-cover object-top"
                  fallbackLabel="Captura del borrador inicial"
                />
              </div>
              <div className="p-4 text-xs text-[#4B5563] font-serif italic">
                Captura 1 — Referencia del prototipo inicial de EFINAL utilizada como base visual.
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="bg-white border border-dashed border-slate-300 rounded-lg p-6 flex flex-col justify-center">
                <p className="font-mono text-xs text-[#4B6473] mb-1">Captura adicional 02</p>
                <p className="text-sm font-medium text-[#1F2428]">
                  [capturas del proceso de investigación o edición]
                </p>
              </div>
              <div className="bg-white border border-dashed border-slate-300 rounded-lg p-6 flex flex-col justify-center">
                <p className="font-mono text-xs text-[#4B6473] mb-1">Captura adicional 03</p>
                <p className="text-sm font-medium text-[#1F2428]">
                  [capturas de trabajo colaborativo o prompts utilizados]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 pb-6 border-b border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                Contexto académico
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2428]">
                Universidad Continental
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
                <div>
                  <dt className="text-xs text-[#6B7280]">Asignatura</dt>
                  <dd className="font-semibold text-[#1F2428]">
                    Gestión del Aprendizaje y Cultura Digital
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7280]">Institución</dt>
                  <dd className="font-semibold text-[#1F2428]">Universidad Continental</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7280]">Periodo y sección</dt>
                  <dd className="font-mono text-xs text-[#2C3338]">[Periodo / Sección / NRC]</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7280]">Docente</dt>
                  <dd className="font-mono text-xs text-[#2C3338]">[Nombre del docente]</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                <MapPin className="w-4 h-4" />
                <span>Mapa de [lugar]</span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F5F7F8] p-6 space-y-3">
                <p className="font-serif text-lg font-bold text-[#1F2428]">Ubicación: [lugar]</p>
                <p className="text-sm text-[#4B5563]">
                  [Dirección o sede de la Universidad Continental correspondiente a lugar]
                </p>
                <div className="aspect-[16/9] rounded border border-dashed border-slate-300 bg-white flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="w-8 h-8 text-[#4B6473] mb-2" />
                  <p className="text-sm font-medium text-[#1F2428]">Mapa de [lugar]</p>
                  <p className="text-xs font-mono text-[#6B7280] mt-1">
                    [Insertar mapa interactivo o coordenadas de lugar]
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#F5F7F8] border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
                  Contacto académico
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#1F2428]">
                  Formulario de contacto
                </h2>
                <p className="text-xs text-[#4B5563]">
                  Formulario de demostración académica: los datos ingresados no se envían ni se
                  almacenan en ningún servidor o base de datos.
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-start gap-3 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Demostración completada</p>
                    <p className="text-xs text-emerald-900 mt-0.5">
                      Tu mensaje fue validado en pantalla. Ningún dato personal ha sido guardado ni
                      transmitido.
                    </p>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 border border-red-300 text-red-900 text-xs font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#1F2428] mb-1.5"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ingresa tu nombre"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-md text-sm text-[#1F2428] focus:outline-none focus:border-[#4B6473]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#1F2428] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    placeholder="estudiante@ejemplo.edu.pe"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-md text-sm text-[#1F2428] focus:outline-none focus:border-[#4B6473]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#1F2428] mb-1.5"
                  >
                    Asunto (opcional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={asunto}
                    onChange={(e) => setAsunto(e.target.value)}
                    placeholder="Consulta sobre el proyecto EFINAL"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-md text-sm text-[#1F2428] focus:outline-none focus:border-[#4B6473]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#1F2428] mb-1.5"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Escribe tu comentario académico..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-md text-sm text-[#1F2428] focus:outline-none focus:border-[#4B6473]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#4B6473] hover:bg-[#384C58] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar consulta de demostración</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
