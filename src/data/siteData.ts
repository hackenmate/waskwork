import {
  AiToolRow,
  InfographicStep,
  JudicialCase,
  PlazoRow,
  Requirement268,
  TeamMember,
} from '../types';

import heroBannerImg from '../assets/images/hero_justicia_peru_1797212146077.jpg';
import justificacionImg from '../assets/images/justificacion_balanza_1797212144669.jpg';
import audienciaImg from '../assets/images/audiencia_preventiva_1797212147101.jpg';

const BASE = import.meta.env.BASE_URL;

export const HERO_BANNER_IMAGE = heroBannerImg;
export const JUSTIFICACION_IMAGE = justificacionImg;
export const AUDIENCIA_IMAGE = audienciaImg;
export const PROCESS_CAPTURE_IMAGE = `${BASE}assets/aistudio/image_f5f278c6.png`;

export const VIDEO_STORYBOARD_SEGMENTS = [
  {
    id: 1,
    range: '00:00 – 00:15',
    title: 'El dilema constitucional',
    caption:
      '¿Cuándo una medida cautelar necesaria se convierte en una condena anticipada frente al derecho a la presunción de inocencia?',
  },
  {
    id: 2,
    range: '00:15 – 00:30',
    title: 'El dato penitenciario en el Perú',
    caption:
      'En febrero de 2026, el 37 % de la población penitenciaria tenía condición de procesada según cifras del INPE.',
  },
  {
    id: 3,
    range: '00:30 – 00:45',
    title: 'Tres requisitos concurrentes',
    caption:
      'El artículo 268 del Código Procesal Penal exige simultáneamente elementos graves, pena probable mayor a 5 años y peligro procesal.',
  },
  {
    id: 4,
    range: '00:45 – 01:00',
    title: 'Control judicial y plazos máximos',
    caption:
      'Plazos de 9, 18 y 36 meses sin prolongaciones y revisión de oficio obligatoria cada 6 meses para resguardar el debido proceso.',
  },
];

export const INFOGRAPHIC_STEPS: InfographicStep[] = [
  {
    id: 1,
    number: '01',
    title: 'Requerimiento fiscal',
    shortDesc: 'Solicitud motivada del Ministerio Público ante el juez.',
    detail:
      'El fiscal presenta por escrito el requerimiento de prisión preventiva ante el Juez de Investigación Preparatoria, sustentando de forma individualizada cada uno de los presupuestos materiales exigidos por la ley.',
    actor: 'Ministerio Público (Fiscalía)',
  },
  {
    id: 2,
    number: '02',
    title: 'Audiencia',
    shortDesc: 'Debate oral, público y contradictorio entre las partes.',
    detail:
      'Se realiza una audiencia oral con la presencia obligatoria del fiscal, el abogado defensor y el imputado (salvo supuestos legales excepcionales). Cada parte expone y contradice los elementos de convicción y el peligro procesal.',
    actor: 'Juez, Fiscalía y Defensa Técnica',
  },
  {
    id: 3,
    number: '03',
    title: 'Evaluación judicial',
    shortDesc: 'Verificación estricta y conjunta de los requisitos del art. 268.',
    detail:
      'El juez analiza si concurren simultáneamente los tres presupuestos materiales del artículo 268 del Código Procesal Penal, aplicando además el test de proporcionalidad frente a medidas menos gravosas como la comparecencia con restricciones.',
    actor: 'Juez de Investigación Preparatoria',
  },
  {
    id: 4,
    number: '04',
    title: 'Decisión y apelación',
    shortDesc: 'Resolución motivada sujeta a impugnación en segunda instancia.',
    detail:
      'El juzgado emite una resolución debidamente fundamentada declarando fundado o infundado el pedido. La parte inconforme puede interponer recurso de apelación para que la Sala Penal Superior revise la decisión.',
    actor: 'Juzgado y Sala Penal Superior',
  },
];

export const REQUIREMENTS_268: Requirement268[] = [
  {
    id: 'elementos',
    code: 'Art. 268, inc. 1',
    title: 'Graves y fundados elementos de convicción',
    summary:
      'Deben existir indicios sólidos, objetivos y verificables que vinculen razonablemente al investigado como autor o partícipe del hecho delictivo.',
    legalNote: 'No bastan sospechas simples ni conjeturas iniciales.',
  },
  {
    id: 'pena',
    code: 'Art. 268, inc. 2',
    title: 'Sanción probable superior a 5 años',
    summary:
      'La prognosis de pena privativa de libertad que razonablemente se impondría al concluir el proceso debe superar los cinco años.',
    legalNote: 'Se evalúa la pena concreta probable, no solo el mínimo abstracto.',
  },
  {
    id: 'peligro',
    code: 'Art. 268, inc. 3',
    title: 'Peligro de fuga u obstaculización',
    summary:
      'Debe acreditarse riesgo procesal real: que el investigado eluda la acción de la justicia (peligro de fuga) o destruya, oculte o altere medios de prueba o influya en testigos (obstaculización).',
    legalNote: 'La gravedad del delito por sí sola no sustituye al peligro procesal.',
  },
];

export const PLAZOS_MAXIMOS: PlazoRow[] = [
  {
    tipoProceso: 'Proceso común (simple)',
    plazoMaximo: '9 meses',
    observacion: 'Límite ordinario inicial sin prolongaciones.',
  },
  {
    tipoProceso: 'Proceso complejo',
    plazoMaximo: '18 meses',
    observacion: 'Aplicable cuando concurren pluralidad de imputados, delitos o diligencias extensas.',
  },
  {
    tipoProceso: 'Criminalidad organizada',
    plazoMaximo: '36 meses',
    observacion: 'Límite ordinario máximo para investigaciones contra organizaciones criminales.',
  },
];

export const JUDICIAL_CASES: JudicialCase[] = [
  {
    id: 1,
    title: 'Caso ficticio 1: Hurto agravado en grado de tentativa',
    offense: 'Delito contra el patrimonio (caso ficticio académico).',
    probableSentence: '4 años de pena privativa de libertad probable.',
    convictionElements:
      'Registro de cámaras de seguridad, acta de intervención policial y declaración coincidente de dos testigos.',
    proceduralRisk:
      'El investigado no presentó contrato de trabajo vigente en la audiencia inicial.',
    correctDecision: 'no_procede',
    explanation:
      'No procede la prisión preventiva. Aunque existen elementos de convicción, la sanción probable (4 años) no supera los 5 años exigidos por el artículo 268 del Código Procesal Penal. Como los requisitos son copulativos, la falta de uno solo impide dictar la medida.',
    keyArticleNote: 'Falta el requisito 2: sanción probable superior a 5 años.',
  },
  {
    id: 2,
    title: 'Caso ficticio 2: Colusión agravada y alteración de documentos',
    offense: 'Delito contra la administración pública (caso ficticio académico).',
    probableSentence: '8 años de pena privativa de libertad probable.',
    convictionElements:
      'Pericia contable oficial, transferencias bancarias trazadas y comunicaciones verificadas que vinculan directamente al investigado.',
    proceduralRisk:
      'Se acreditó la eliminación reciente de correos institucionales relevantes para la investigación y la compra de un boleto aéreo de salida sin retorno pese a no contar con arraigo familiar ni laboral.',
    correctDecision: 'procede',
    explanation:
      'Procede la prisión preventiva. Concurren simultáneamente los tres requisitos del artículo 268: graves y fundados elementos de convicción, prognosis de pena superior a 5 años (8 años) y peligro concreto tanto de obstaculización probatoria como de fuga.',
    keyArticleNote: 'Concurren los tres requisitos copulativos del art. 268.',
  },
  {
    id: 3,
    title: 'Caso ficticio 3: Lesiones graves en contexto de tránsito',
    offense: 'Delito contra la vida, el cuerpo y la salud (caso ficticio académico).',
    probableSentence: '6 años de pena privativa de libertad probable.',
    convictionElements:
      'Certificado médico legal, peritaje técnico de accidente y dosaje practicado oportunamente.',
    proceduralRisk:
      'El imputado acredita domicilio fijo desde hace 12 años, familia dependiente, empleo formal verificado y ha asistido puntualmente a todas las citaciones fiscales previas, sin indicios de interferencia con testigos.',
    correctDecision: 'no_procede',
    explanation:
      'No procede la prisión preventiva. Pese a existir graves elementos de convicción y una pena probable superior a 5 años (6 años), no se verifica peligro de fuga ni obstaculización de la verdad. Dictarla vulneraría la presunción de inocencia al operar como pena anticipada.',
    keyArticleNote: 'Falta el requisito 3: no se acredita peligro procesal.',
  },
];

export const AI_TOOLS_ROWS: AiToolRow[] = [
  {
    tool: 'Claude',
    usage:
      'Estructuración del guion académico, contraste argumentativo sobre presunción de inocencia y revisión de coherencia jurídica del contenido.',
    example:
      'Prompt orientado a organizar los tres presupuestos copulativos del art. 268 del Código Procesal Penal en lenguaje claro para estudiantes universitarios.',
    reflection: '[experiencia real]',
  },
  {
    tool: 'Gemini',
    usage:
      'Apoyo en la síntesis de contenidos digitales, ideación de la infografía en 4 pasos y diseño de la experiencia educativa interactiva.',
    example:
      'Prompt para estructurar los casos ficticios del simulador judicial verificando la aplicación simultánea de los requisitos legales.',
    reflection: '[experiencia real]',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'jhon',
    name: 'Jhon Edison Ccorahua Amau',
    photoSrc: `${BASE}assets/team/jhon_ccorahua.png`,
    photoAlt: 'Fotografía real de Jhon Edison Ccorahua Amau',
    career: '[Carrera profesional]',
    role: '[Rol en el equipo]',
    aiPhotoSlot: '[Foto con IA]',
    socialLinks: '[LinkedIn y redes sociales]',
  },
  {
    id: 'rosendo',
    name: 'Rosendo Delgado Aguirre',
    photoSrc: `${BASE}assets/team/rosendo_delgado.png`,
    photoAlt: 'Fotografía real de Rosendo Delgado Aguirre en obra de construcción',
    career: '[Carrera profesional]',
    role: '[Rol en el equipo]',
    aiPhotoSlot: '[Foto con IA]',
    socialLinks: '[LinkedIn y redes sociales]',
  },
  {
    id: 'integrante-3',
    name: '[Nombre completo del integrante 3]',
    photoSrc: `${BASE}assets/aistudio/image_349a8717.png`,
    photoAlt: 'Fotografía real del tercer integrante del equipo',
    career: '[Carrera profesional]',
    role: '[Rol en el equipo]',
    aiPhotoSlot: '[Foto con IA]',
    socialLinks: '[LinkedIn y redes sociales]',
    isPlaceholderName: true,
  },
];
