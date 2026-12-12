import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

export function useReduceMotion(): boolean {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let active = true;
    let sawChange = false;

    void AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active && !sawChange) {
          setReduceMotion(enabled);
        }
      })
      .catch(() => {
        // Keep the default when the platform cannot report the setting.
      });

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      (enabled) => {
        sawChange = true;
        setReduceMotion(enabled);
      },
    );

    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  return reduceMotion;
}
