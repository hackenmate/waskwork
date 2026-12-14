import React from 'react';
import { BookMarked, FileText } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export const ReferenciasPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Referencias"
        subtitle="Formato APA 7 correspondiente exclusivamente a las fuentes del PDF adjunto."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="bg-[#F5F7F8] border border-slate-200 rounded-lg p-6 flex items-start gap-4">
            <FileText className="w-6 h-6 text-[#4B6473] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="font-serif text-xl font-bold text-[#1F2428]">
                Criterio de rigor bibliográfico (Normas APA 7.ª edición)
              </h2>
              <p className="text-sm sm:text-base text-[#2C3338] leading-relaxed">
                Por disposición metodológica del proyecto, esta sección debe incluir{' '}
                <strong>únicamente las referencias contenidas en el PDF adjunto</strong> del trabajo.
                Para evitar la invención de autores, fechas o enlaces, los campos bibliográficos
                pendientes del PDF se mantienen entre corchetes.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#4B6473]">
              <BookMarked className="w-4 h-4" />
              <span>Listado en formato APA 7 (sangría francesa)</span>
            </div>

            <ol className="space-y-4 divide-y divide-slate-200 border-t border-b border-slate-200 py-4 text-sm sm:text-base text-[#1F2428]">
              <li className="pt-2 pl-8 -indent-8 leading-relaxed">
                [Referencia 1 del PDF adjunto en formato APA 7: Apellido, N. o Institución. (Año).{' '}
                <em>Título del documento o norma</em>. Editorial o entidad. URL o DOI exacto del
                PDF]
              </li>
              <li className="pt-4 pl-8 -indent-8 leading-relaxed">
                [Referencia 2 del PDF adjunto en formato APA 7: Apellido, N. o Institución. (Año).{' '}
                <em>Título del informe o estudio (p. ej., dato INPE de febrero de 2026)</em>.
                Editorial o entidad. URL exacto del PDF]
              </li>
              <li className="pt-4 pl-8 -indent-8 leading-relaxed">
                [Referencia 3 del PDF adjunto en formato APA 7: Congreso Constituyente Democrático /
                Poder Ejecutivo. (Año). <em>Constitución Política del Perú (art. 2, inc. 24, lit. e)</em>{' '}
                / <em>Código Procesal Penal (art. 268)</em> — completar según cita exacta del PDF
                adjunto]
              </li>
              <li className="pt-4 pl-8 -indent-8 leading-relaxed">
                [Agregar aquí cualquier referencia adicional incluida exclusivamente en el PDF
                adjunto siguiendo el formato APA 7]
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};
