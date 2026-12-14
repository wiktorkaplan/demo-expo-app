/* eslint-disable import/no-duplicates -- gesture-handler must load before other native modules, and the root view comes from the same package */
import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
/* eslint-enable import/no-duplicates */
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import * as SystemUI from 'expo-system-ui';
import { colors } from '@/theme/tokens';

export default function RootLayout() {
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.canvas);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
