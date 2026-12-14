export type PageId =
  | 'inicio'
  | 'justificacion'
  | 'contenido'
  | 'recurso'
  | 'herramientas'
  | 'referencias'
  | 'creditos';

export interface InfographicStep {
  id: number;
  number: string;
  title: string;
  shortDesc: string;
  detail: string;
  actor: string;
}

export interface Requirement268 {
  id: string;
  code: string;
  title: string;
  summary: string;
  legalNote: string;
}

export interface PlazoRow {
  tipoProceso: string;
  plazoMaximo: string;
  observacion: string;
}

export interface JudicialCase {
  id: number;
  title: string;
  offense: string;
  probableSentence: string;
  convictionElements: string;
  proceduralRisk: string;
  correctDecision: 'procede' | 'no_procede';
  explanation: string;
  keyArticleNote: string;
}

export interface AiToolRow {
  tool: string;
  usage: string;
  example: string;
  reflection: string;
}

export interface TeamMember {
  id: string;
  name: string;
  photoSrc: string;
  photoAlt: string;
  career: string;
  role: string;
  aiPhotoSlot: string;
  socialLinks: string;
  isPlaceholderName?: boolean;
}
