import { useEffect } from 'react';
import { BackHandler, Platform } from 'react-native';
import { useSheetStore } from '@/state/sheet-store';

export function useAndroidOverlayBack(): void {
  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        const { productId, articleId, closeSheet } = useSheetStore.getState();
        if (productId !== null || articleId !== null) {
          closeSheet();
          return true;
        }

        return false;
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);
}
