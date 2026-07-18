import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Mapa: undefined;
  Atividades: undefined;
  Perfil: undefined;
};

export type NewOccurrenceStackParamList = {
  OccurrenceForm: undefined;
  CategorySelect: undefined;
  LocationConfirm: undefined;
  OccurrenceSuccess: { protocol: string };
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  NewOccurrenceFlow: NavigatorScreenParams<NewOccurrenceStackParamList>;
  OccurrenceDetails: { occurrenceId: string };
  Ranking: undefined;
  Notifications: undefined;
};
