export const colors = {
  primary: '#1E7A34',
  primaryDark: '#145A26',
  primaryLight: '#E7F4EA',
  secondary: '#2E9E44',
  background: '#F5F7F6',
  card: '#FFFFFF',
  border: '#E2E8E4',
  text: '#1A1D1B',
  textMuted: '#6B7770',
  danger: '#D64545',
  warning: '#E0A800',
  info: '#2F80ED',
  success: '#1E7A34',
  white: '#FFFFFF',
  gold: '#D4A017',
  silver: '#9AA5A0',
  bronze: '#C57A3E',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

export const typography = {
  h1: { fontSize: 24, fontWeight: '700' as const },
  h2: { fontSize: 20, fontWeight: '700' as const },
  h3: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
};

export const statusColors: Record<string, string> = {
  Aberto: '#2F80ED',
  'Em Análise': '#E0A800',
  'Em Atendimento': '#E0A800',
  Resolvido: '#1E7A34',
};
