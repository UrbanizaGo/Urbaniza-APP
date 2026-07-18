import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OccurrenceFormScreen } from '@/screens/newOccurrence/OccurrenceFormScreen';
import { CategorySelectScreen } from '@/screens/newOccurrence/CategorySelectScreen';
import { LocationConfirmScreen } from '@/screens/newOccurrence/LocationConfirmScreen';
import { OccurrenceSuccessScreen } from '@/screens/newOccurrence/OccurrenceSuccessScreen';
import { NewOccurrenceStackParamList } from './types';

const Stack = createNativeStackNavigator<NewOccurrenceStackParamList>();

export function NewOccurrenceNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OccurrenceForm" component={OccurrenceFormScreen} />
      <Stack.Screen name="CategorySelect" component={CategorySelectScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="LocationConfirm" component={LocationConfirmScreen} />
      <Stack.Screen name="OccurrenceSuccess" component={OccurrenceSuccessScreen} />
    </Stack.Navigator>
  );
}
