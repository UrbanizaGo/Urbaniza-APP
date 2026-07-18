import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { RootStackParamList } from '@/navigation/types';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '@/navigation/types';

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const QUICK_ACTIONS: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: (nav: Nav) => void;
}[] = [
  { label: 'Mapa de Ocorrências', icon: 'map-outline', onPress: (nav) => nav.navigate('Mapa') },
  { label: 'Minhas Solicitações', icon: 'document-text-outline', onPress: (nav) => nav.navigate('Atividades') },
  { label: 'Ranking Cidadão', icon: 'star-outline', onPress: (nav) => nav.navigate('Ranking') },
  { label: 'Notícias e Avisos', icon: 'notifications-outline', onPress: (nav) => nav.navigate('Notifications') },
];

export function HomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xl }}>
      <View style={styles.topBar}>
        <Text style={styles.logo}>🏙️ UrbanizaGO</Text>
        <View style={{ flexDirection: 'row', gap: 16 }}>
          <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <Ionicons name="menu-outline" size={22} color={colors.text} />
        </View>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Olá, cidadão!</Text>
        <Text style={styles.heroSubtitle}>Como podemos melhorar sua cidade hoje?</Text>
      </View>

      <TouchableOpacity
        style={styles.newButton}
        onPress={() => navigation.navigate('NewOccurrenceFlow', { screen: 'OccurrenceForm' })}
      >
        <Ionicons name="camera-outline" size={20} color={colors.white} />
        <Text style={styles.newButtonText}>Nova Ocorrência</Text>
      </TouchableOpacity>

      <View style={styles.grid}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity key={action.label} style={styles.gridItem} onPress={() => action.onPress(navigation)}>
            <Ionicons name={action.icon} size={22} color={colors.primary} />
            <Text style={styles.gridLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: 54,
    paddingBottom: spacing.md,
  },
  logo: {
    ...typography.h3,
    color: colors.text,
  },
  hero: {
    marginHorizontal: spacing.md,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  heroTitle: {
    ...typography.h2,
    color: colors.primaryDark,
    marginBottom: 4,
  },
  heroSubtitle: {
    ...typography.body,
    color: colors.textMuted,
  },
  newButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    marginHorizontal: spacing.md,
    borderRadius: radius.md,
    paddingVertical: 14,
    marginBottom: spacing.lg,
  },
  newButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  gridItem: {
    width: '47%',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  gridLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
});
