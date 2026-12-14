import { ReactNode } from 'react';
import { View } from 'react-native';
import * as tokens from '@/theme/tokens';

export function HomeFrame(props: { children: ReactNode }) {
  return (
    <View style={{ flex: 1, backgroundColor: tokens.colors.canvas }}>
      {props.children}
    </View>
  );
}
