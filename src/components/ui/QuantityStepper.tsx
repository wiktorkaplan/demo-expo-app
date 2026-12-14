import { Minus, Plus } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { pl } from '@/services/i18n';
import * as tokens from '@/theme/tokens';

type QuantityStepperProps = {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  incrementTestID?: string;
  decrementTestID?: string;
};

export function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  incrementTestID,
  decrementTestID,
}: QuantityStepperProps) {
  const reduceMotion = useReduceMotion();

  return (
    <View
      style={{
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'stretch',
        overflow: 'hidden',
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={pl.cart.decrease}
        testID={decrementTestID}
        onPress={onDecrement}
        style={{
          width: 48,
          height: 48,
          borderRadius: tokens.radius.control,
          backgroundColor: tokens.colors.tint,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Minus color={tokens.colors.navy} size={18} />
      </Pressable>
      <Animated.Text
        key={quantity}
        entering={reduceMotion ? undefined : ZoomIn.duration(140)}
        style={{
          flex: 1,
          textAlign: 'center',
          color: tokens.colors.navy,
          fontSize: tokens.type.button.fontSize,
          fontWeight: '600',
        }}
      >
        {quantity}
      </Animated.Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={pl.cart.increase}
        testID={incrementTestID}
        onPress={onIncrement}
        style={{
          width: 48,
          height: 48,
          borderRadius: tokens.radius.control,
          backgroundColor: tokens.colors.orange,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Plus color={tokens.colors.surface} size={18} />
      </Pressable>
    </View>
  );
}
