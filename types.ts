
export interface BirthData {
  name: string;
  date: string;
  time: string;
  location: string;
  isHeliocentric: boolean;
  workDescription?: string;
  lat?: number;
  lng?: number;
}

export interface OriginCard {
  name: string;
  activation: 'Alta' | 'Media' | 'Baja' | 'Latente';
  description: string;
  karma: string;
  traits: string[];
}

export interface DNAStrand {
  name: string;
  origin: string;
  function: string;
  consciousness: string;
  ray: number;
}

export interface StarseedDNA {
  strands: DNAStrand[];
  summary: string;
}

export interface EsotericReport {
  monadicRay: RayInfo;
  soulRay: RayInfo;
  personalityRay: RayInfo;
  ashram: string;
  starseedOrigin: string;
  karmicLessons: string[];
  akashicOverview: string;
  fixedStars: string[];
  isHeliocentric: boolean;
  planets: PlanetPosition[];
  ascendant: string;
  midheaven: string;
  isMasterChart?: boolean;
  rectificationDiff?: string;
  initiaticSynthesis?: string;
  workText?: string;
  workAnalysis?: string;
  archetype?: {
    title: string;
    weapon: string;
    ability: string;
    description: string;
  };
  soulArchitecture?: {
    mentalRay: number;
    astralRay: number;
    physicalRay: number;
  };
  logiaBlanca?: {
    level: string;
    role: string;
    description: string;
  };
  primordialOrigins: OriginCard[];
  starseedDNA?: StarseedDNA;
}

export interface RayInfo {
  number: number;
  name: string;
  color: string;
  description: string;
}

export interface PlanetPosition {
  name: string;
  symbol: string;
  degree: number; 
  sign: string;
  signDegree: number;
  minutes: number;
  house: number;
  isRetrograde?: boolean;
  isEsoteric?: boolean;
  esotericMeaning?: string;
  rayAssignment?: number;
}

export enum Tab {
  CHART = 'CHART',
  RAYS = 'RAYS',
  KARMA = 'KARMA',
  AKASHIC = 'AKASHIC',
  STARSEED = 'STARSEED',
  INITIATIC = 'INITIATIC',
  WORK = 'WORK',
  METHODOLOGY = 'METHODOLOGY',
  ORIGINS = 'ORIGINS',
  DNA = 'DNA'
}
