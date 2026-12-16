import { useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import * as tokens from '@/theme/tokens';

type CatalogSkeletonProps = {
  paddingTop: number;
};

export function CatalogSkeleton({ paddingTop }: CatalogSkeletonProps) {
  return (
    <View
      accessibilityRole="progressbar"
      style={{
        flex: 1,
        backgroundColor: tokens.colors.canvas,
        paddingTop,
        paddingHorizontal: tokens.space.x16,
        paddingBottom: tokens.space.x24,
        gap: tokens.space.x24,
      }}
    >
      <View
        style={{
          width: 168,
          height: 220,
          borderRadius: tokens.radius.card,
          backgroundColor: tokens.colors.surface,
          padding: 10,
          gap: tokens.space.x8,
        }}
      >
        <ShimmerBlock
          style={{ height: 110, borderRadius: tokens.radius.control }}
        />
        <ShimmerBlock style={{ height: 14, width: '80%', borderRadius: 10 }} />
        <ShimmerBlock style={{ height: 12, width: '50%', borderRadius: 10 }} />
        <ShimmerBlock
          style={{ height: 32, borderRadius: tokens.radius.control }}
        />
      </View>
      <View style={{ gap: tokens.space.x12 }}>
        <View style={{ flexDirection: 'row', gap: tokens.space.x12 }}>
          <CategoryTile />
          <CategoryTile />
        </View>
        <View style={{ flexDirection: 'row', gap: tokens.space.x12 }}>
          <CategoryTile />
          <CategoryTile />
        </View>
      </View>
      <View style={{ gap: tokens.space.x12 }}>
        <ArticleRow />
        <ArticleRow />
        <ArticleRow />
      </View>
    </View>
  );
}

function CategoryTile() {
  return (
    <View
      style={{
        flex: 1,
        height: 120,
        borderRadius: tokens.radius.card,
        backgroundColor: tokens.colors.surface,
        padding: 10,
        gap: tokens.space.x8,
      }}
    >
      <ShimmerBlock style={{ flex: 1, borderRadius: tokens.radius.control }} />
      <ShimmerBlock style={{ height: 12, width: '70%', borderRadius: 10 }} />
    </View>
  );
}

function ArticleRow() {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: tokens.space.x12,
        borderRadius: tokens.radius.card,
        backgroundColor: tokens.colors.surface,
        padding: 10,
      }}
    >
      <ShimmerBlock
        style={{ width: 72, height: 72, borderRadius: tokens.radius.control }}
      />
      <View style={{ flex: 1, gap: tokens.space.x8 }}>
        <ShimmerBlock style={{ height: 14, width: '90%', borderRadius: 10 }} />
        <ShimmerBlock style={{ height: 12, width: '70%', borderRadius: 10 }} />
        <ShimmerBlock style={{ height: 12, width: '40%', borderRadius: 10 }} />
      </View>
    </View>
  );
}

function ShimmerBlock({ style }: { style: ViewStyle }) {
  const reduceMotion = useReduceMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) {
      progress.value = 0;
      return;
    }

    progress.value = withRepeat(
      withTiming(1, {
        duration: tokens.motion.shimmerMs,
        easing: Easing.linear,
      }),
      -1,
      false,
    );

    return () => {
      cancelAnimation(progress);
    };
  }, [progress, reduceMotion]);

  const sheenStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -64 + progress.value * 240 }],
  }));

  return (
    <View
      style={[
        {
          overflow: 'hidden',
          backgroundColor: tokens.colors.disabledBg,
        },
        style,
      ]}
    >
      {reduceMotion ? null : (
        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 64,
              backgroundColor: tokens.colors.surface,
              opacity: 0.65,
            },
            sheenStyle,
          ]}
        />
      )}
    </View>
  );
}
