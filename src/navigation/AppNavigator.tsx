import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabNavigator } from './TabNavigator';
import { NewOccurrenceNavigator } from './NewOccurrenceNavigator';
import { OccurrenceDetailsScreen } from '@/screens/OccurrenceDetailsScreen';
import { RankingScreen } from '@/screens/RankingScreen';
import { NotificationsScreen } from '@/screens/NotificationsScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Stack usada depois que o usuário já está autenticado
export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen
        name="NewOccurrenceFlow"
        component={NewOccurrenceNavigator}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="OccurrenceDetails" component={OccurrenceDetailsScreen} />
      <Stack.Screen name="Ranking" component={RankingScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
}
