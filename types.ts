export enum Page {
  WELCOME,
  SELECTION,
  DASHBOARD,
  RECOMMENDATIONS,
}

export interface CompanyInfo {
  sector: string;
  size: string;
  model: string;
}

export interface Technology {
  id: string;
  // Fix: Corrected typo in property name from 'name:toString' to 'name'.
  name: string;
  description: string;
  category: string;
  cost_range: {
    min: number;
    avg: number;
    max: number;
  };
  params: {
    E: number; // Efficiency
    P: number; // Productivity
    R: number; // Relational
    S: number; // Symbolic
  };
}

export enum ImplementationTime {
  IMMEDIATE = 'Imediato (0-3 meses)',
  SHORT = 'Curto prazo (4-6 meses)',
  MEDIUM = 'Médio prazo (7-12 meses)',
  LONG = 'Longo prazo (12-24 meses)',
}

export interface SelectedTechnology {
  technology: Technology;
  timeline: ImplementationTime;
}

export interface Indices {
  ddi: number;
  cci: number;
  vsi: number;
}

export interface SimulationResult {
  companyInfo: CompanyInfo;
  selectedTechnologies: SelectedTechnology[];
  indices: Indices;
}

export type TechnologyCategory = 'Automação' | 'Digitalização' | 'IA Aplicada' | 'Dados' | 'Eficiência Física' | 'Marketing' | 'Segurança';