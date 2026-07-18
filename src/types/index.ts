export type OccurrenceStatus = 'Aberto' | 'Em Análise' | 'Em Atendimento' | 'Resolvido';

export type OccurrenceCategory =
  | 'Buracos em vias'
  | 'Iluminação pública'
  | 'Descarte irregular de lixo'
  | 'Vazamento de água'
  | 'Queda de árvores'
  | 'Problemas de sinalização'
  | 'Outros';

export interface StatusHistoryEntry {
  status: OccurrenceStatus;
  date: string;
}

export interface Occurrence {
  id: string;
  protocol: string;
  category: OccurrenceCategory;
  description: string;
  address: string;
  city: string;
  status: OccurrenceStatus;
  photoUrl?: string;
  createdAt: string;
  history: StatusHistoryEntry[];
}

export interface RankingUser {
  id: string;
  name: string;
  points: number;
  position: number;
  avatarUrl?: string;
  isCurrentUser?: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  kind: 'status' | 'achievement';
}
