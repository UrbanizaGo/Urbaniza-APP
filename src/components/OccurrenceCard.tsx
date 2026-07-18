import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Occurrence } from '@/types';
import { StatusBadge } from './StatusBadge';
import { colors, radius, spacing, typography } from '@/theme/theme';

interface Props {
  occurrence: Occurrence;
  onPress?: () => void;
}

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'Buracos em vias': 'alert-circle-outline',
  'Iluminação pública': 'bulb-outline',
  'Descarte irregular de lixo': 'trash-outline',
  'Vazamento de água': 'water-outline',
  'Queda de árvores': 'leaf-outline',
  'Problemas de sinalização': 'warning-outline',
  Outros: 'ellipsis-horizontal-outline',
};

export function OccurrenceCard({ occurrence, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.thumb}>
        {occurrence.photoUrl ? (
          <Image source={{ uri: occurrence.photoUrl }} style={styles.thumbImage} />
        ) : (
          <Ionicons
            name={CATEGORY_ICONS[occurrence.category] ?? 'image-outline'}
            size={26}
            color={colors.primary}
          />
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.protocol}>{occurrence.protocol}</Text>
        <Text style={styles.category}>{occurrence.category}</Text>
        <StatusBadge status={occurrence.status} />
      </View>
      <Text style={styles.date}>{occurrence.createdAt}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  protocol: {
    ...typography.caption,
    color: colors.textMuted,
  },
  category: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
