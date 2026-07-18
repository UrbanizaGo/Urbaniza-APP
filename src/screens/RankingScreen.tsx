import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/Header';
import { RANKING, CURRENT_USER } from '@/data/mockData';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { RankingUser } from '@/types';

const MEDAL_COLORS: Record<number, string> = {
  1: colors.gold,
  2: colors.silver,
  3: colors.bronze,
};

export function RankingScreen() {
  const [scope, setScope] = useState<'geral' | 'bairro'>('geral');

  return (
    <View style={styles.container}>
      <Header title="Ranking Cidadão" />

      <View style={styles.currentUserCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={26} color={colors.white} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.currentUserName}>Você</Text>
          <Text style={styles.currentUserPoints}>{CURRENT_USER.points} pontos</Text>
        </View>
        <Ionicons name="ribbon" size={28} color={colors.gold} />
      </View>

      <View style={styles.scopeTabs}>
        <TouchableOpacity style={styles.scopeTab} onPress={() => setScope('geral')}>
          <Text style={[styles.scopeText, scope === 'geral' && styles.scopeTextActive]}>Ranking Geral</Text>
          {scope === 'geral' && <View style={styles.scopeIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity style={styles.scopeTab} onPress={() => setScope('bairro')}>
          <Text style={[styles.scopeText, scope === 'bairro' && styles.scopeTextActive]}>Meu Bairro</Text>
          {scope === 'bairro' && <View style={styles.scopeIndicator} />}
        </TouchableOpacity>
      </View>

      <FlatList
        data={RANKING}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.md }}
        renderItem={({ item }: { item: RankingUser }) => (
          <View style={[styles.row, item.isCurrentUser && styles.rowHighlight]}>
            <Text style={styles.position}>{item.position}</Text>
            <View style={styles.avatarSmall}>
              <Ionicons name="person" size={16} color={colors.white} />
            </View>
            <Text style={styles.name}>{item.name}</Text>
            {MEDAL_COLORS[item.position] ? (
              <Ionicons name="medal" size={20} color={MEDAL_COLORS[item.position]} />
            ) : (
              <Text style={styles.points}>{item.points} pontos</Text>
            )}
          </View>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.moreButton}>
            <Text style={styles.moreButtonText}>Ver todas as posições</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  currentUserCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    margin: spacing.md,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentUserName: { color: colors.white, fontWeight: '700', fontSize: 16 },
  currentUserPoints: { color: 'rgba(255,255,255,0.85)', fontSize: 13 },
  scopeTabs: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: spacing.lg },
  scopeTab: { paddingVertical: spacing.sm },
  scopeText: { ...typography.body, color: colors.textMuted, fontWeight: '600' },
  scopeTextActive: { color: colors.primary },
  scopeIndicator: { height: 2, backgroundColor: colors.primary, marginTop: 6, borderRadius: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  rowHighlight: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  position: { width: 20, textAlign: 'center', fontWeight: '700', color: colors.text },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1, ...typography.body, color: colors.text },
  points: { ...typography.caption, color: colors.textMuted },
  moreButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  moreButtonText: { color: colors.text, fontWeight: '600' },
});
