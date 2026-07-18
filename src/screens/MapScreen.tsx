import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, radius, spacing, statusColors, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';
import { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const FILTERS = ['Todas', 'Buracos', 'Iluminação', 'Lixo', 'Mais'];

// Coordenadas simuladas espalhadas ao redor do centro de SP para os pins do mapa
const MOCK_PINS = [
  { id: '1', lat: -23.548, lng: -46.635, status: 'Aberto' },
  { id: '2', lat: -23.552, lng: -46.63, status: 'Em Análise' },
  { id: '3', lat: -23.55, lng: -46.638, status: 'Resolvido' },
  { id: '4', lat: -23.556, lng: -46.632, status: 'Aberto' },
  { id: '5', lat: -23.545, lng: -46.628, status: 'Em Análise' },
];

export function MapScreen() {
  const navigation = useNavigation<Nav>();
  const { occurrences } = useOccurrences();
  const [activeFilter, setActiveFilter] = useState('Todas');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mapa de Ocorrências</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{ latitude: -23.55, longitude: -46.633, latitudeDelta: 0.03, longitudeDelta: 0.03 }}
      >
        {MOCK_PINS.map((pin) => (
          <Marker
            key={pin.id}
            coordinate={{ latitude: pin.lat, longitude: pin.lng }}
            pinColor={statusColors[pin.status] ?? colors.primary}
            onPress={() => navigation.navigate('OccurrenceDetails', { occurrenceId: occurrences[0]?.id })}
          />
        ))}
      </MapView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters} contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.md }}>
        {FILTERS.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 54, paddingBottom: spacing.md, paddingHorizontal: spacing.md, backgroundColor: colors.card },
  title: { ...typography.h3, color: colors.text },
  map: { flex: 1 },
  filters: { position: 'absolute', bottom: spacing.md, left: 0, right: 0 },
  filterChip: {
    backgroundColor: colors.card,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { color: colors.text, fontWeight: '600', fontSize: 13 },
  filterTextActive: { color: colors.white },
});
