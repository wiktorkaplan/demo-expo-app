import * as Haptics from 'expo-haptics';

export function triggerHaptic(kind: 'light' | 'medium'): void {
  const style =
    kind === 'light'
      ? Haptics.ImpactFeedbackStyle.Light
      : Haptics.ImpactFeedbackStyle.Medium;

  // Simulators and devices without a haptic engine reject this call.
  void Haptics.impactAsync(style).catch(() => {});
}
