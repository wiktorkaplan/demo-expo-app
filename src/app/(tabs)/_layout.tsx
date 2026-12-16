import { useEffect, useLayoutEffect } from 'react';
import { Platform, Text } from 'react-native';
import { Tabs, useNavigation, usePathname } from 'expo-router';
import { StatusBar, setStatusBarStyle } from 'expo-status-bar';
import { NavigationBar } from 'expo-navigation-bar';
import * as SystemUI from 'expo-system-ui';
import {
  House,
  Search,
  ShoppingCart,
  Sparkles,
  User,
} from 'lucide-react-native';
import { badgeCount } from '@/domain/cart';
import { GarageDrawer } from '@/features/garage/GarageDrawer';
import { emitHomeTabPress } from '@/features/home/home-tab-press';
import { pl } from '@/services/i18n';
import { useCartStore } from '@/state/cart-store';
import { useGarageUiStore } from '@/state/garage-ui-store';
import { colors } from '@/theme/tokens';

export default function TabsLayout() {
  const navigation = useNavigation();
  const pathname = usePathname();
  const lines = useCartStore((state) => state.lines);
  const count = badgeCount(lines);
  const drawerOpen = useGarageUiStore((state) => state.drawerOpen);
  // Light status icons only on the navy Home chrome; every other surface is light.
  const onHome =
    !drawerOpen && (pathname === '/' || pathname === '/index');
  const statusBarStyle = onHome ? 'light' : 'dark';
  const rootBackground = onHome ? colors.navy : colors.canvas;

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(rootBackground);
  }, [rootBackground]);

  // iOS prefers the native-stack screen's statusBarStyle over <StatusBar />.
  useLayoutEffect(() => {
    setStatusBarStyle(statusBarStyle);
    navigation.setOptions({ statusBarStyle });
    navigation.getParent()?.setOptions({ statusBarStyle });
  }, [navigation, statusBarStyle]);

  return (
    <>
      <StatusBar style={statusBarStyle} />
      {Platform.OS === 'android' ? <NavigationBar style="dark" /> : null}
      <GarageDrawer>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarHideOnKeyboard: true,
            tabBarActiveTintColor: colors.navy,
            tabBarInactiveTintColor: colors.textSecondary,
            tabBarLabel: ({ focused, color, children }) => (
              <Text
                style={{
                  color,
                  fontSize: 10,
                  fontWeight: focused ? '700' : '400',
                }}
              >
                {children}
              </Text>
            ),
            // Do not set height/paddingBottom — BottomTabBar already applies
            // safe-area insets once. Extra padding doubles the Android gap.
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopColor: colors.line,
              elevation: 0,
            },
            tabBarBadgeStyle: {
              backgroundColor: colors.orange,
              color: colors.surface,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: pl.tabs.home,
              tabBarButtonTestID: 'tab-home',
              tabBarIcon: ({ color, size, focused }) => (
                <House
                  color={color}
                  size={size}
                  strokeWidth={focused ? 2.5 : 2}
                />
              ),
            }}
            listeners={({ navigation }) => ({
              tabPress: () => {
                const state = navigation.getState();
                const activeRoute = state.routes[state.index];
                if (activeRoute?.name === 'index') {
                  emitHomeTabPress();
                }
              },
            })}
          />
          <Tabs.Screen
            name="search"
            options={{
              title: pl.tabs.search,
              tabBarButtonTestID: 'tab-search',
              tabBarIcon: ({ color, size, focused }) => (
                <Search
                  color={color}
                  size={size}
                  strokeWidth={focused ? 2.5 : 2}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="cart"
            options={{
              title: pl.tabs.cart,
              tabBarButtonTestID: 'tab-cart',
              tabBarBadge: count === 0 ? undefined : count,
              tabBarIcon: ({ color, size, focused }) => (
                <ShoppingCart
                  color={color}
                  size={size}
                  strokeWidth={focused ? 2.5 : 2}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="assistant"
            options={{
              title: pl.tabs.assistant,
              tabBarButtonTestID: 'tab-assistant',
              tabBarIcon: ({ color, size, focused }) => (
                <Sparkles
                  color={color}
                  size={size}
                  strokeWidth={focused ? 2.5 : 2}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              title: pl.tabs.profile,
              tabBarButtonTestID: 'tab-profile',
              tabBarIcon: ({ color, size, focused }) => (
                <User
                  color={color}
                  size={size}
                  strokeWidth={focused ? 2.5 : 2}
                />
              ),
            }}
          />
        </Tabs>
      </GarageDrawer>
    </>
  );
}
