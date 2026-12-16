import { useEffect } from 'react';
import { Platform, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { useToastStore } from '@/state/toast-store';
import * as tokens from '@/theme/tokens';

const ENTER_OFFSET = 12;

export function ToastHost() {
  const message = useToastStore((state) => state.message);
  const tone = useToastStore((state) => state.tone);
  const hideToast = useToastStore((state) => state.hideToast);
  const insets = useSafeAreaInsets();
  const reduceMotion = useReduceMotion();
  const translateY = useSharedValue(0);

  useEffect(() => {
    if (!message) {
      return;
    }

    const timer = setTimeout(() => {
      hideToast();
    }, tokens.motion.toastMs);

    return () => {
      clearTimeout(timer);
    };
  }, [hideToast, message]);

  useEffect(() => {
    if (!message || reduceMotion) {
      translateY.value = 0;
      return;
    }

    translateY.value = ENTER_OFFSET;
    translateY.value = withTiming(0, { duration: tokens.motion.snapMs });
  }, [message, reduceMotion, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (!message) {
    return null;
  }

  const dotColor =
    tone === 'error' ? tokens.colors.error : tokens.colors.orange;

  return (
    <Animated.View
      testID="toast"
      accessibilityLiveRegion={Platform.OS === 'android' ? 'polite' : undefined}
      style={[
        {
          position: 'absolute',
          left: tokens.space.x16,
          right: tokens.space.x16,
          bottom: insets.bottom + 49 + tokens.space.x16,
          zIndex: 20,
          flexDirection: 'row',
          alignItems: 'center',
          gap: tokens.space.x8,
          borderRadius: tokens.radius.toast,
          backgroundColor: tokens.colors.navy,
          paddingVertical: tokens.space.x12,
          paddingHorizontal: tokens.space.x16,
        },
        animatedStyle,
      ]}
    >
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: dotColor,
        }}
      />
      <Text
        style={[tokens.type.body, { color: tokens.colors.surface, flex: 1 }]}
      >
        {message}
      </Text>
    </Animated.View>
  );
}
