import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { colors, radius, spacing, statusColors, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';

export function OccurrenceDetailsScreen() {
  const route = useRoute();
  const { occurrenceId } = route.params as { occurrenceId: string };
  const { occurrences } = useOccurrences();
  const occurrence = occurrences.find((o) => o.id === occurrenceId) ?? occurrences[0];

  if (!occurrence) return null;

  return (
    <View style={styles.container}>
      <Header title={occurrence.protocol} showBack />
      <ScrollView contentContainerStyle={{ padding: spacing.md }}>
        <View style={styles.titleRow}>
          <Ionicons name="alert-circle-outline" size={20} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.category}>{occurrence.category}</Text>
            <Text style={styles.address}>{occurrence.address}</Text>
            <Text style={styles.city}>{occurrence.city}</Text>
          </View>
        </View>

        <View style={styles.photo}>
          {occurrence.photoUrl ? (
            <Image source={{ uri: occurrence.photoUrl }} style={styles.photoImage} />
          ) : (
            <Ionicons name="image-outline" size={40} color={colors.textMuted} />
          )}
        </View>

        <Text style={styles.sectionLabel}>Descrição</Text>
        <Text style={styles.description}>{occurrence.description}</Text>

        <Text style={styles.sectionLabel}>Registrado em</Text>
        <Text style={styles.description}>{occurrence.createdAt}</Text>

        <Text style={styles.sectionLabel}>Histórico de Status</Text>
        <View style={styles.timeline}>
          {occurrence.history.map((entry, index) => (
            <View key={index} style={styles.timelineRow}>
              <View style={styles.timelineDotColumn}>
                <View style={[styles.timelineDot, { backgroundColor: statusColors[entry.status] }]} />
                {index < occurrence.history.length - 1 && <View style={styles.timelineLine} />}
              </View>
              <View style={{ flex: 1 }}>
                <StatusBadge status={entry.status} />
                <Text style={styles.timelineDate}>{entry.date}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  titleRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  category: { ...typography.h3, color: colors.text },
  address: { ...typography.body, color: colors.textMuted },
  city: { ...typography.caption, color: colors.textMuted },
  photo: {
    height: 180,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  photoImage: { width: '100%', height: '100%' },
  sectionLabel: { ...typography.caption, color: colors.textMuted, marginTop: spacing.md, marginBottom: 4 },
  description: { ...typography.body, color: colors.text },
  timeline: { marginTop: spacing.sm },
  timelineRow: { flexDirection: 'row', gap: spacing.sm },
  timelineDotColumn: { alignItems: 'center', width: 16 },
  timelineDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  timelineLine: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: 4 },
  timelineDate: { ...typography.caption, color: colors.textMuted, marginTop: 4, marginBottom: spacing.md },
});
