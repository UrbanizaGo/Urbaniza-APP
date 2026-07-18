import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, CommonActions } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, radius, spacing, typography } from '@/theme/theme';
import { useOccurrences } from '@/context/OccurrenceContext';
import { RootStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function OccurrenceSuccessScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute();
  const { protocol } = route.params as { protocol: string };
  const { resetDraft } = useOccurrences();

  const goToMyRequests = () => {
    resetDraft();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'MainTabs', params: { screen: 'Atividades' } }],
      })
    );
  };

  const registerAnother = () => {
    resetDraft();
    navigation.navigate('NewOccurrenceFlow', { screen: 'OccurrenceForm' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="checkmark" size={40} color={colors.white} />
      </View>
      <Text style={styles.title}>Ocorrência registrada com sucesso!</Text>

      <View style={styles.protocolBox}>
        <Text style={styles.protocolLabel}>Número do protocolo</Text>
        <Text style={styles.protocolValue}>{protocol}</Text>
      </View>

      <Text style={styles.hint}>
        Você pode acompanhar o status na seção "Minhas Solicitações".
      </Text>

      <TouchableOpacity style={styles.primaryButton} onPress={goToMyRequests}>
        <Text style={styles.primaryButtonText}>Ver Minhas Solicitações</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={registerAnother}>
        <Text style={styles.secondaryButtonText}>Registrar outra ocorrência</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: { ...typography.h2, color: colors.text, textAlign: 'center', marginBottom: spacing.lg },
  protocolBox: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.lg,
  },
  protocolLabel: { ...typography.caption, color: colors.textMuted },
  protocolValue: { ...typography.h2, color: colors.primary, marginTop: 4 },
  hint: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.xl },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.sm,
  },
  primaryButtonText: { color: colors.white, fontWeight: '700', fontSize: 15 },
  secondaryButton: {
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonText: { color: colors.text, fontWeight: '600', fontSize: 15 },
});
