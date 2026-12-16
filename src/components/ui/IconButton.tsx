import { ReactNode } from 'react';
import { Pressable } from 'react-native';
import * as tokens from '@/theme/tokens';

type IconButtonProps = {
  icon: ReactNode;
  accessibilityLabel: string;
  onPress: () => void;
  testID?: string;
};

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  testID,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => ({
        width: 48,
        height: 48,
        borderRadius: tokens.radius.control,
        borderWidth: 1.5,
        borderColor: tokens.colors.borderLight,
        backgroundColor: tokens.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      })}
    >
      {icon}
    </Pressable>
  );
}
