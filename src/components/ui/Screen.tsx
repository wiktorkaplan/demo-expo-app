import { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as tokens from '@/theme/tokens';

type ScreenProps = {
  title: string;
  children?: ReactNode;
};

export function Screen({ title, children }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: tokens.colors.canvas,
        paddingTop: insets.top + tokens.space.x16,
        paddingHorizontal: tokens.space.x16,
      }}
    >
      <Text
        accessibilityRole="header"
        style={[tokens.type.screenTitle, { color: tokens.colors.navy }]}
      >
        {title}
      </Text>
      {children}
    </View>
  );
}
