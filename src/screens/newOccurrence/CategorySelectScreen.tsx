import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Header } from '@/components/Header';
import { CATEGORIES } from '@/data/mockData';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';

export function CategorySelectScreen() {
  const navigation = useNavigation();
  const { setDraft } = useOccurrences();

  return (
    <View style={styles.container}>
      <Header title="Categoria" />
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.label}
        contentContainerStyle={{ padding: spacing.md }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => {
              setDraft((prev) => ({ ...prev, category: item.label }));
              navigation.goBack();
            }}
          >
            <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={22} color={colors.primary} />
            <Text style={styles.label}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  label: { ...typography.body, color: colors.text },
});
