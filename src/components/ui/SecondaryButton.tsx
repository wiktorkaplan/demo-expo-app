import { Pressable, Text } from 'react-native';
import * as tokens from '@/theme/tokens';

type SecondaryButtonProps = {
  label: string;
  onPress: () => void;
  testID?: string;
};

export function SecondaryButton({
  label,
  onPress,
  testID,
}: SecondaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => ({
        height: 48,
        borderRadius: tokens.radius.control,
        borderWidth: 1.5,
        borderColor: tokens.colors.borderLight,
        backgroundColor: tokens.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: tokens.space.x16,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Text style={[tokens.type.button, { color: tokens.colors.navy }]}>
        {label}
      </Text>
    </Pressable>
  );
}
