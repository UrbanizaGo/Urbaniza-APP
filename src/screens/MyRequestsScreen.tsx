import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OccurrenceCard } from '@/components/OccurrenceCard';
import { colors, spacing, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';
import { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TABS = ['Todas', 'Abertas', 'Resolvidas'] as const;
type Tab = (typeof TABS)[number];

export function MyRequestsScreen() {
  const navigation = useNavigation<Nav>();
  const { occurrences } = useOccurrences();
  const [activeTab, setActiveTab] = useState<Tab>('Todas');

  const filtered = useMemo(() => {
    if (activeTab === 'Todas') return occurrences;
    if (activeTab === 'Resolvidas') return occurrences.filter((o) => o.status === 'Resolvido');
    return occurrences.filter((o) => o.status !== 'Resolvido');
  }, [occurrences, activeTab]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Solicitações</Text>
      </View>

      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab} style={styles.tab} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.md }}
        renderItem={({ item }) => (
          <OccurrenceCard
            occurrence={item}
            onPress={() => navigation.navigate('OccurrenceDetails', { occurrenceId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="document-outline" size={32} color={colors.textMuted} />
            <Text style={styles.emptyText}>Nenhuma ocorrência encontrada</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 54, paddingBottom: spacing.md, paddingHorizontal: spacing.md, backgroundColor: colors.card },
  title: { ...typography.h3, color: colors.text },
  tabs: { flexDirection: 'row', backgroundColor: colors.card, paddingHorizontal: spacing.md },
  tab: { marginRight: spacing.lg, paddingVertical: spacing.sm },
  tabText: { ...typography.body, color: colors.textMuted, fontWeight: '600' },
  tabTextActive: { color: colors.primary },
  tabIndicator: { height: 2, backgroundColor: colors.primary, marginTop: 6, borderRadius: 1 },
  empty: { alignItems: 'center', paddingTop: spacing.xl, gap: spacing.sm },
  emptyText: { ...typography.body, color: colors.textMuted },
});
