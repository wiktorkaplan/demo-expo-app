import { ReactNode, useEffect } from 'react';
import { View } from 'react-native';
import * as SystemUI from 'expo-system-ui';
import * as tokens from '@/theme/tokens';

export function HomeFrame(props: { children: ReactNode }) {
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(tokens.colors.navy);

    return () => {
      void SystemUI.setBackgroundColorAsync(tokens.colors.canvas);
    };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: tokens.colors.navy }}>
      {props.children}
    </View>
  );
}
