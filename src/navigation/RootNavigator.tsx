import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { OccurrenceProvider } from '@/context/OccurrenceContext';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { colors } from '@/theme/theme';

// Decide se mostra o fluxo de login/cadastro ou o app principal
function Gate() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
}

export function RootNavigator() {
  return (
    <AuthProvider>
      <OccurrenceProvider>
        <NavigationContainer>
          <Gate />
        </NavigationContainer>
      </OccurrenceProvider>
    </AuthProvider>
  );
}
