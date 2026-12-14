import { Tabs, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  House,
  Search,
  ShoppingCart,
  Sparkles,
  User,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { badgeCount } from '@/domain/cart';
import { pl } from '@/services/i18n';
import { useCartStore } from '@/state/cart-store';
import { colors } from '@/theme/tokens';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const lines = useCartStore((state) => state.lines);
  const count = badgeCount(lines);

  return (
    <>
      <StatusBar style={pathname === '/' ? 'light' : 'dark'} />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: colors.navy,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            height: 56 + insets.bottom,
            paddingBottom: insets.bottom,
            backgroundColor: colors.surface,
            borderTopColor: colors.line,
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
            tabBarIcon: ({ color, size }) => (
              <House color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: pl.tabs.search,
            tabBarButtonTestID: 'tab-search',
            tabBarIcon: ({ color, size }) => (
              <Search color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="cart"
          options={{
            title: pl.tabs.cart,
            tabBarButtonTestID: 'tab-cart',
            tabBarBadge: count === 0 ? undefined : count,
            tabBarIcon: ({ color, size }) => (
              <ShoppingCart color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="assistant"
          options={{
            title: pl.tabs.assistant,
            tabBarButtonTestID: 'tab-assistant',
            tabBarIcon: ({ color, size }) => (
              <Sparkles color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: pl.tabs.profile,
            tabBarButtonTestID: 'tab-profile',
            tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
          }}
        />
      </Tabs>
    </>
  );
}
