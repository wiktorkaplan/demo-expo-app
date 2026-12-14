import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

export function useHaptic() {
  return useCallback((kind: 'light' | 'medium') => {
    const style =
      kind === 'light'
        ? Haptics.ImpactFeedbackStyle.Light
        : Haptics.ImpactFeedbackStyle.Medium;

    // Simulators and devices without a haptic engine reject this call.
    void Haptics.impactAsync(style).catch(() => {});
  }, []);
}
