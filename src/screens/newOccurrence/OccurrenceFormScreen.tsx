import React from 'react';
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Header } from '@/components/Header';
import { StepIndicator } from './StepIndicator';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';
import { NewOccurrenceStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<NewOccurrenceStackParamList, 'OccurrenceForm'>;

export function OccurrenceFormScreen() {
  const navigation = useNavigation<Nav>();
  const { draft, setDraft } = useOccurrences();

  const pickImage = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permissão necessária', 'Precisamos da câmera para fotografar a ocorrência.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!result.canceled) {
      setDraft((prev) => ({ ...prev, photoUri: result.assets[0].uri }));
    }
  };

  const canProceed = draft.description.trim().length > 0 && !!draft.category;

  return (
    <View style={styles.container}>
      <Header title="Nova Ocorrência" />
      <StepIndicator currentStep={1} />

      <View style={styles.content}>
        <Text style={styles.label}>Foto da ocorrência</Text>
        <View style={styles.photoRow}>
          <View style={styles.photoPreview}>
            {draft.photoUri ? (
              <Image source={{ uri: draft.photoUri }} style={styles.photoImage} />
            ) : (
              <Ionicons name="image-outline" size={28} color={colors.textMuted} />
            )}
          </View>
          <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
            <Ionicons name="camera-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Descreva o problema..."
          placeholderTextColor={colors.textMuted}
          multiline
          maxLength={500}
          value={draft.description}
          onChangeText={(text) => setDraft((prev) => ({ ...prev, description: text }))}
        />
        <Text style={styles.counter}>{draft.description.length}/500</Text>

        <Text style={styles.label}>Categoria</Text>
        <TouchableOpacity style={styles.selectInput} onPress={() => navigation.navigate('CategorySelect')}>
          <Text style={draft.category ? styles.selectValue : styles.selectPlaceholder}>
            {draft.category ?? 'Selecione uma categoria'}
          </Text>
          <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
        </TouchableOpacity>

        <Text style={styles.label}>Localização</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={16} color={colors.textMuted} />
          <Text style={styles.locationText}>Localização obtida automaticamente</Text>
        </View>

        <TouchableOpacity
          style={[styles.nextButton, !canProceed && styles.nextButtonDisabled]}
          disabled={!canProceed}
          onPress={() => navigation.navigate('LocationConfirm')}
        >
          <Text style={styles.nextButtonText}>Próximo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md },
  label: { ...typography.body, fontWeight: '600', color: colors.text, marginBottom: spacing.xs, marginTop: spacing.md },
  photoRow: { flexDirection: 'row', gap: spacing.sm },
  photoPreview: {
    width: 90,
    height: 90,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  photoImage: { width: '100%', height: '100%' },
  cameraButton: {
    width: 90,
    height: 90,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textArea: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    minHeight: 90,
    textAlignVertical: 'top',
    color: colors.text,
  },
  counter: { alignSelf: 'flex-end', color: colors.textMuted, fontSize: 12, marginTop: 4 },
  selectInput: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectValue: { color: colors.text, fontSize: 15 },
  selectPlaceholder: { color: colors.textMuted, fontSize: 15 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locationText: { color: colors.textMuted, fontSize: 13 },
  nextButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  nextButtonDisabled: { opacity: 0.5 },
  nextButtonText: { color: colors.white, fontWeight: '700', fontSize: 15 },
});
