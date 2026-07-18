import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeScreen } from '@/screens/HomeScreen';
import { MapScreen } from '@/screens/MapScreen';
import { MyRequestsScreen } from '@/screens/MyRequestsScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { MainTabParamList, RootStackParamList } from './types';
import { colors } from '@/theme/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  Home: 'home-outline',
  Mapa: 'map-outline',
  Atividades: 'list-outline',
  Perfil: 'person-outline',
};

const LABELS: Record<keyof MainTabParamList, string> = {
  Home: 'Início',
  Mapa: 'Mapa',
  Atividades: 'Atividades',
  Perfil: 'Perfil',
};

// Botão flutuante central "+" que fica sobreposto à tab bar, atalho para Nova Ocorrência
function NewOccurrenceFab() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate('NewOccurrenceFlow', { screen: 'OccurrenceForm' })}
      activeOpacity={0.85}
    >
      <Ionicons name="add" size={30} color={colors.white} />
    </TouchableOpacity>
  );
}

export function TabNavigator() {
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: '#9AA5A0',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={ICONS[route.name as keyof MainTabParamList]} size={size} color={color} />
          ),
          tabBarLabel: LABELS[route.name as keyof MainTabParamList],
          tabBarStyle: styles.tabBar,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Mapa" component={MapScreen} />
        <Tab.Screen name="Atividades" component={MyRequestsScreen} />
        <Tab.Screen name="Perfil" component={ProfileScreen} />
      </Tab.Navigator>
      <NewOccurrenceFab />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: { height: 64, paddingBottom: 8, paddingTop: 6 },
  fab: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 34,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
});
