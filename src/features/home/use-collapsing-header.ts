import { useEffect } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import * as tokens from '@/theme/tokens';

const HEADER_DEAD_ZONE_PX = tokens.motion.headerDeadZonePx;
const HEADER_SNAP_MS = tokens.motion.snapMs;
const BOTTOM_BOUNCE_GUARD_PX = 48;

export function trackHeaderScroll(
  offsetY: number,
  contentHeight: number,
  viewportHeight: number,
  translateY: SharedValue<number>,
  buffer: SharedValue<number>,
  lastOffsetY: SharedValue<number>,
  headerHeight: SharedValue<number>,
): void {
  'worklet';
  const maxOffset = Math.max(0, contentHeight - viewportHeight);

  // Rubber-band past the end is not an upward scroll, so it must not reveal the header.
  if (maxOffset > 0 && offsetY > maxOffset) {
    lastOffsetY.value = maxOffset;
    buffer.value = 0;
    return;
  }

  if (offsetY <= 0) {
    translateY.value = 0;
    buffer.value = 0;
    lastOffsetY.value = offsetY;
    return;
  }

  const delta = offsetY - lastOffsetY.value;
  lastOffsetY.value = offsetY;

  if (
    maxOffset > 0 &&
    delta < 0 &&
    offsetY >= maxOffset - BOTTOM_BOUNCE_GUARD_PX
  ) {
    buffer.value = 0;
    return;
  }

  buffer.value += delta;

  // A drag shorter than the dead zone stays buffered and does not move the header.
  if (Math.abs(buffer.value) < HEADER_DEAD_ZONE_PX) {
    return;
  }

  const next = translateY.value - buffer.value;
  const hiddenLimit = -headerHeight.value;
  translateY.value = Math.min(0, Math.max(hiddenLimit, next));
  buffer.value = 0;
}

export function isBottomOverscroll(
  offsetY: number,
  contentHeight: number,
  viewportHeight: number,
): boolean {
  'worklet';
  const maxOffset = Math.max(0, contentHeight - viewportHeight);
  return maxOffset > 0 && offsetY >= maxOffset - BOTTOM_BOUNCE_GUARD_PX;
}

export function keepHeaderHidden(
  translateY: SharedValue<number>,
  buffer: SharedValue<number>,
  headerHeight: SharedValue<number>,
  reduceMotion: SharedValue<boolean>,
): void {
  'worklet';
  const height = headerHeight.value;
  buffer.value = 0;

  if (height <= 0) {
    return;
  }

  translateY.value = withTiming(-height, {
    duration: reduceMotion.value ? 0 : HEADER_SNAP_MS,
  });
}

export function revealHeader(
  translateY: SharedValue<number>,
  buffer: SharedValue<number>,
  lastOffsetY: SharedValue<number>,
): void {
  'worklet';
  translateY.value = 0;
  buffer.value = 0;
  lastOffsetY.value = 0;
}

export function snapHeader(
  translateY: SharedValue<number>,
  buffer: SharedValue<number>,
  headerHeight: SharedValue<number>,
  reduceMotion: SharedValue<boolean>,
): void {
  'worklet';
  const height = headerHeight.value;
  buffer.value = 0;

  if (height <= 0) {
    translateY.value = 0;
    return;
  }

  const hidden = -translateY.value;
  const target = hidden < height / 2 ? 0 : -height;
  translateY.value = withTiming(target, {
    duration: reduceMotion.value ? 0 : HEADER_SNAP_MS,
  });
}

export function useCollapsingHeader(headerHeight: number) {
  const reduceMotion = useReduceMotion();
  const translateY = useSharedValue(0);
  const buffer = useSharedValue(0);
  const lastOffsetY = useSharedValue(0);
  const headerHeightSv = useSharedValue(headerHeight);
  const reduceMotionSv = useSharedValue(reduceMotion);

  useEffect(() => {
    headerHeightSv.value = headerHeight;
  }, [headerHeight, headerHeightSv]);

  useEffect(() => {
    reduceMotionSv.value = reduceMotion;
  }, [reduceMotion, reduceMotionSv]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const onScroll = (offsetY: number) => {
    'worklet';
    trackHeaderScroll(
      offsetY,
      0,
      0,
      translateY,
      buffer,
      lastOffsetY,
      headerHeightSv,
    );
  };

  const onEndDrag = (offsetY: number) => {
    'worklet';
    if (offsetY <= 0) {
      revealHeader(translateY, buffer, lastOffsetY);
      return;
    }

    snapHeader(translateY, buffer, headerHeightSv, reduceMotionSv);
  };

  return {
    style,
    onScroll,
    onEndDrag,
    translateY,
    buffer,
    lastOffsetY,
    headerHeightSv,
    reduceMotionSv,
  };
}
