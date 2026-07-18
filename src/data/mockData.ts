import { AppNotification, Occurrence, OccurrenceCategory, RankingUser } from '@/types';

export const CATEGORIES: { label: OccurrenceCategory; icon: string }[] = [
  { label: 'Buracos em vias', icon: 'alert-circle-outline' },
  { label: 'Iluminação pública', icon: 'bulb-outline' },
  { label: 'Descarte irregular de lixo', icon: 'trash-outline' },
  { label: 'Vazamento de água', icon: 'water-outline' },
  { label: 'Queda de árvores', icon: 'leaf-outline' },
  { label: 'Problemas de sinalização', icon: 'warning-outline' },
  { label: 'Outros', icon: 'ellipsis-horizontal-outline' },
];

export const MOCK_OCCURRENCES: Occurrence[] = [
  {
    id: '1',
    protocol: '#OG2024-000123',
    category: 'Buracos em vias',
    description: 'Buraco grande na via, dificultando a passagem de veículos.',
    address: 'Rua das Flores, 123 - Centro',
    city: 'São Paulo - SP',
    status: 'Em Atendimento',
    createdAt: '11/05/2024',
    history: [
      { status: 'Aberto', date: '10/05/2024 - 14:30' },
      { status: 'Em Análise', date: '10/05/2024 - 16:45' },
      { status: 'Em Atendimento', date: '11/05/2024 - 09:10' },
    ],
  },
  {
    id: '2',
    protocol: '#OG2024-000098',
    category: 'Iluminação pública',
    description: 'Poste apagado há vários dias, deixando a rua escura à noite.',
    address: 'Av. Brasil, 456',
    city: 'São Paulo - SP',
    status: 'Em Análise',
    createdAt: '08/05/2024',
    history: [
      { status: 'Aberto', date: '07/05/2024 - 19:00' },
      { status: 'Em Análise', date: '08/05/2024 - 10:00' },
    ],
  },
  {
    id: '3',
    protocol: '#OG2024-000076',
    category: 'Descarte irregular de lixo',
    description: 'Acúmulo de lixo na calçada, atraindo animais.',
    address: 'Rua das Palmeiras, 789 - Jardim',
    city: 'São Paulo - SP',
    status: 'Resolvido',
    createdAt: '02/05/2024',
    history: [
      { status: 'Aberto', date: '01/05/2024 - 08:20' },
      { status: 'Em Análise', date: '01/05/2024 - 14:00' },
      { status: 'Em Atendimento', date: '02/05/2024 - 09:00' },
      { status: 'Resolvido', date: '03/05/2024 - 10:20' },
    ],
  },
  {
    id: '4',
    protocol: '#OG2024-000054',
    category: 'Vazamento de água',
    description: 'Vazamento constante próximo ao meio-fio.',
    address: 'Rua Sete de Setembro, 55',
    city: 'São Paulo - SP',
    status: 'Resolvido',
    createdAt: '28/04/2024',
    history: [
      { status: 'Aberto', date: '27/04/2024 - 07:00' },
      { status: 'Resolvido', date: '28/04/2024 - 15:00' },
    ],
  },
];

export const RANKING: RankingUser[] = [
  { id: '1', name: 'Marina Silva', points: 480, position: 1 },
  { id: '2', name: 'João Almeida', points: 410, position: 2 },
  { id: '3', name: 'Carlos Santos', points: 375, position: 3 },
  { id: '4', name: 'Você', points: 350, position: 4, isCurrentUser: true },
  { id: '5', name: 'Fernanda Lima', points: 300, position: 5 },
];

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: '1',
    title: 'Ocorrência atualizada',
    message: 'Sua ocorrência #OG2024-000123 foi atualizada para Em Atendimento.',
    date: '11/05/2024 - 09:10',
    read: false,
    kind: 'status',
  },
  {
    id: '2',
    title: 'Ocorrência atualizada',
    message: 'Sua ocorrência #OG2024-000098 foi atualizada para Em Análise.',
    date: '08/05/2024 - 16:30',
    read: false,
    kind: 'status',
  },
  {
    id: '3',
    title: 'Ocorrência resolvida',
    message: 'Sua ocorrência #OG2024-000076 foi resolvida. Avalie o atendimento!',
    date: '03/05/2024 - 10:20',
    read: true,
    kind: 'status',
  },
  {
    id: '4',
    title: 'Nova medalha!',
    message: 'Parabéns! Você ganhou a medalha Guardião do Bairro.',
    date: '30/04/2024 - 14:00',
    read: true,
    kind: 'achievement',
  },
  {
    id: '5',
    title: 'Nova conquista!',
    message: 'Você alcançou 350 pontos.',
    date: '28/04/2024 - 11:15',
    read: true,
    kind: 'achievement',
  },
];

export const CURRENT_USER = {
  name: 'Ana Clara',
  email: 'anaclara@email.com',
  points: 350,
  registeredCount: 15,
  resolvedCount: 8,
  level: 'Nível 2 - Guardião do Bairro',
};
