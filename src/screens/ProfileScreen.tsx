import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CURRENT_USER } from '@/data/mockData';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { useAuth } from '@/context/AuthContext';

const MENU_ITEMS: { label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: 'Meus Dados', icon: 'person-outline' },
  { label: 'Medalhas', icon: 'ribbon-outline' },
  { label: 'Histórico de Atividades', icon: 'time-outline' },
  { label: 'Configurações', icon: 'settings-outline' },
  { label: 'Ajuda e Suporte', icon: 'help-circle-outline' },
];

export function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meu Perfil</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={colors.white} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{user?.name ?? CURRENT_USER.name}</Text>
          <Text style={styles.email}>{user?.email ?? CURRENT_USER.email}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{CURRENT_USER.registeredCount}</Text>
          <Text style={styles.statLabel}>Ocorrências registradas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{CURRENT_USER.resolvedCount}</Text>
          <Text style={styles.statLabel}>Resolvidas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: colors.primary }]}>{CURRENT_USER.points}</Text>
          <Text style={styles.statLabel}>Pontos</Text>
        </View>
      </View>

      <View style={styles.menu}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem}>
            <Ionicons name={item.icon} size={20} color={colors.text} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() =>
          Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Sair', style: 'destructive', onPress: logout },
          ])
        }
      >
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 54, paddingBottom: spacing.md, paddingHorizontal: spacing.md, backgroundColor: colors.card },
  title: { ...typography.h3, color: colors.text },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    margin: spacing.md,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { ...typography.h3, color: colors.text },
  email: { ...typography.caption, color: colors.textMuted },
  statsRow: { flexDirection: 'row', marginHorizontal: spacing.md, gap: spacing.sm, marginBottom: spacing.md },
  statBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    alignItems: 'center',
  },
  statValue: { ...typography.h2, color: colors.text },
  statLabel: { ...typography.caption, color: colors.textMuted, textAlign: 'center', marginTop: 4 },
  menu: { backgroundColor: colors.card, marginHorizontal: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuLabel: { flex: 1, ...typography.body, color: colors.text },
  logoutButton: { margin: spacing.md, alignItems: 'center', padding: spacing.md },
  logoutText: { color: colors.danger, fontWeight: '700', fontSize: 15 },
});
