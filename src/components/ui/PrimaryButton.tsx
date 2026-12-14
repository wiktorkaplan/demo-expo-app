import { Pressable, Text } from 'react-native';
import * as tokens from '@/theme/tokens';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        height: 48,
        borderRadius: tokens.radius.control,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: tokens.space.x16,
        backgroundColor: disabled
          ? tokens.colors.disabledBg
          : pressed
            ? tokens.colors.orangePress
            : tokens.colors.orange,
      })}
    >
      <Text
        style={[
          tokens.type.button,
          {
            color: disabled
              ? tokens.colors.disabledText
              : tokens.colors.surface,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
