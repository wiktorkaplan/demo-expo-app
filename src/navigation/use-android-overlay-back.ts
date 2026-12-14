import { useEffect } from 'react';
import { BackHandler, Platform } from 'react-native';
import { useGarageUiStore } from '@/state/garage-ui-store';
import { useSheetStore } from '@/state/sheet-store';

export function useAndroidOverlayBack(): void {
  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        const garage = useGarageUiStore.getState();
        if (garage.deleteCandidateId !== null) {
          garage.cancelDelete();
          return true;
        }

        const sheet = useSheetStore.getState();
        if (sheet.productId !== null || sheet.articleId !== null) {
          sheet.closeSheet();
          return true;
        }

        if (garage.drawerOpen && garage.view === 'vin') {
          garage.showList();
          return true;
        }

        if (garage.drawerOpen) {
          garage.closeDrawer();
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
