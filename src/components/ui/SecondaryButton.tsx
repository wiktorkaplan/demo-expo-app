import { ReactNode } from 'react';
import { Pressable, Text } from 'react-native';
import * as tokens from '@/theme/tokens';

type SecondaryButtonProps = {
  label: string;
  onPress: () => void;
  testID?: string;
  icon?: ReactNode;
};

export function SecondaryButton({
  label,
  onPress,
  testID,
  icon,
}: SecondaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => ({
        height: 48,
        flexDirection: 'row',
        borderRadius: tokens.radius.control,
        borderWidth: 1.5,
        borderColor: tokens.colors.borderLight,
        backgroundColor: tokens.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        gap: tokens.space.x8,
        paddingHorizontal: tokens.space.x16,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Text style={[tokens.type.button, { color: tokens.colors.navy }]}>
        {label}
      </Text>
      {icon}
    </Pressable>
  );
}
