import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Header } from '@/components/Header';
import { StepIndicator } from './StepIndicator';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';
import { NewOccurrenceStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<NewOccurrenceStackParamList, 'LocationConfirm'>;

const DEFAULT_REGION = {
  latitude: -23.5505,
  longitude: -46.6333,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

export function LocationConfirmScreen() {
  const navigation = useNavigation<Nav>();
  const { draft, setDraft, submitDraft } = useOccurrences();
  const [region, setRegion] = useState(DEFAULT_REGION);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const position = await Location.getCurrentPositionAsync({});
        setRegion({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      }
    })();
  }, []);

  const handleConfirm = () => {
    setDraft((prev) => ({ ...prev, address: 'Rua das Flores, 123 - Centro, São Paulo - SP' }));
    const created = submitDraft();
    navigation.navigate('OccurrenceSuccess', { protocol: created.protocol });
  };

  return (
    <View style={styles.container}>
      <Header title="Localização" />
      <StepIndicator currentStep={3} />

      <View style={styles.mapWrapper}>
        <MapView style={styles.map} region={region} onRegionChangeComplete={setRegion}>
          <Marker coordinate={region} />
        </MapView>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Endereço identificado</Text>
        <Text style={styles.address}>{draft.address ?? 'Rua das Flores, 123 - Centro'}</Text>
        <Text style={styles.city}>São Paulo - SP</Text>

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirmar Localização</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  mapWrapper: { height: 260, marginHorizontal: spacing.md, borderRadius: radius.md, overflow: 'hidden' },
  map: { flex: 1 },
  content: { padding: spacing.md },
  label: { ...typography.caption, color: colors.textMuted, marginTop: spacing.md },
  address: { ...typography.body, fontWeight: '600', color: colors.text, marginTop: 4 },
  city: { ...typography.caption, color: colors.textMuted },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  confirmButtonText: { color: colors.white, fontWeight: '700', fontSize: 15 },
  backButton: {
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  backButtonText: { color: colors.text, fontWeight: '600', fontSize: 15 },
});
