import { ReactNode } from 'react';
import { useWindowDimensions } from 'react-native';
import { usePathname } from 'expo-router';
import { Drawer } from 'react-native-drawer-layout';
import { GaragePanel } from '@/features/garage/GaragePanel';
import { pl } from '@/services/i18n';
import { useGarageUiStore } from '@/state/garage-ui-store';
import * as tokens from '@/theme/tokens';

export function GarageDrawer(props: { children: ReactNode }) {
  const drawerOpen = useGarageUiStore((state) => state.drawerOpen);
  const openDrawer = useGarageUiStore((state) => state.openDrawer);
  const closeDrawer = useGarageUiStore((state) => state.closeDrawer);
  const { width: windowWidth } = useWindowDimensions();
  const pathname = usePathname();
  const onHomeTab = pathname === '/' || pathname === '/index';
  // Match Home's navy chrome; other tabs stay on canvas.
  const shellBackground = onHomeTab
    ? tokens.colors.navy
    : tokens.colors.canvas;

  return (
    <Drawer
      open={drawerOpen}
      onOpen={openDrawer}
      onClose={closeDrawer}
      drawerPosition="right"
      drawerType="front"
      swipeEnabled
      swipeEdgeWidth={24}
      drawerStyle={{
        width: windowWidth - 24,
        backgroundColor: tokens.colors.canvas,
      }}
      overlayStyle={{ backgroundColor: tokens.colors.scrim }}
      overlayAccessibilityLabel={pl.garage.close}
      renderDrawerContent={() => <GaragePanel />}
      style={{ flex: 1, backgroundColor: shellBackground }}
    >
      {props.children}
    </Drawer>
  );
}
