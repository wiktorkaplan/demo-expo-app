/* eslint-disable import/no-duplicates -- gesture-handler must load before other native modules, and the root view comes from the same package */
import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
/* eslint-enable import/no-duplicates */
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import * as SystemUI from 'expo-system-ui';
import { ToastHost } from '@/components/ui/ToastHost';
import { ArticleSheet } from '@/features/article/ArticleSheet';
import { ProductSheet } from '@/features/product/ProductSheet';
import { useAndroidOverlayBack } from '@/navigation/use-android-overlay-back';
import { colors } from '@/theme/tokens';

export default function RootLayout() {
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.canvas);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <BottomSheetModalProvider>
          <View style={{ flex: 1 }}>
            <Stack screenOptions={{ headerShown: false }} />
            <ToastHost />
            <ProductSheet />
            <ArticleSheet />
            <OverlayBackHandler />
          </View>
        </BottomSheetModalProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

function OverlayBackHandler() {
  useAndroidOverlayBack();
  return null;
}
