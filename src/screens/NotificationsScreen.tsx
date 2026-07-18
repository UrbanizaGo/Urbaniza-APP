import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/Header';
import { NOTIFICATIONS } from '@/data/mockData';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { AppNotification } from '@/types';

export function NotificationsScreen() {
  const [notifications, setNotifications] = useState<AppNotification[]>(NOTIFICATIONS);

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <View style={styles.container}>
      <Header title="Notificações" showBack rightIcon="ellipsis-vertical" />
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.md }}
        renderItem={({ item }) => (
          <View style={[styles.card, !item.read && styles.cardUnread]}>
            <View style={[styles.iconCircle, { backgroundColor: item.kind === 'achievement' ? '#FDF3DA' : colors.primaryLight }]}>
              <Ionicons
                name={item.kind === 'achievement' ? 'trophy-outline' : 'sync-outline'}
                size={18}
                color={item.kind === 'achievement' ? colors.warning : colors.primary}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </View>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.markAllButton} onPress={markAllRead}>
            <Text style={styles.markAllText}>Marcar todas como lidas</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  card: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  cardUnread: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: { ...typography.body, color: colors.text },
  date: { ...typography.caption, color: colors.textMuted, marginTop: 4 },
  markAllButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  markAllText: { color: colors.white, fontWeight: '700' },
});
