import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/theme';

export function StepIndicator({ currentStep }: { currentStep: number }) {
  const steps = [1, 2, 3, 4];
  return (
    <View style={styles.row}>
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <View style={[styles.circle, step <= currentStep && styles.circleActive]}>
            <Text style={[styles.circleText, step <= currentStep && styles.circleTextActive]}>{step}</Text>
          </View>
          {index < steps.length - 1 && (
            <View style={[styles.line, step < currentStep && styles.lineActive]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  circle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#E2E8E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    backgroundColor: colors.primary,
  },
  circleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7770',
  },
  circleTextActive: {
    color: colors.white,
  },
  line: {
    width: 32,
    height: 2,
    backgroundColor: '#E2E8E4',
  },
  lineActive: {
    backgroundColor: colors.primary,
  },
});
