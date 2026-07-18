import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { OccurrenceStatus } from '@/types';
import { radius, statusColors } from '@/theme/theme';

export function StatusBadge({ status }: { status: OccurrenceStatus }) {
  const color = statusColors[status] ?? '#6B7770';
  return (
    <View style={[styles.badge, { backgroundColor: `${color}1A` }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, { color }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
