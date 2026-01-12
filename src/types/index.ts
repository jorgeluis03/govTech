export type Sentiment = 'positive' | 'negative' | 'neutral';

export interface Bill {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  date: string; // ISO date string
  status: 'En Debate' | 'Aprobado' | 'Rechazado' | 'En Comisión';
  metrics: {
    totalVotes: number;
    approvalRate: number; // 0-100
    disapprovalRate: number; // 0-100
    influenceScore: number; // 0-100
  };
}

export interface Vote {
  id: string;
  billId: string;
  userId: string;
  demographics: {
    age: number;
    region: string;
    gender: 'M' | 'F' | 'Other';
    occupation: string;
  };
  voteType: 'approve' | 'disapprove' | 'abstain';
  timestamp: string;
}

export interface Comment {
  id: string;
  billId: string;
  userName: string;
  userRole: string; // e.g., "Ciudadano Verificado"
  content: string;
  sentiment: Sentiment;
  likes: number;
  timestamp: string;
}

export interface Draft {
  id: string;
  title: string;
  status: 'Generado IA' | 'En Revisión' | 'Finalizado';
  lastModified: string;
  content: {
    exposure: string; // Exposición de Motivos
    legalBasis: string; // Fundamento Legal
    text: string; // Texto Sustantivo
  };
}

export interface KPI {
  label: string;
  value: string | number;
  change?: number; // percentage change
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
}
