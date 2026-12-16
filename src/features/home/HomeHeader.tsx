import { useCallback, useRef, useState, type ComponentRef } from 'react';
import {
  Keyboard,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Car, ChevronRight } from 'lucide-react-native';
import { KeyboardController } from 'react-native-keyboard-controller';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AutofixerLogo } from '@/components/brand/AutofixerLogo';
import { pl } from '@/services/i18n';
import { useGarageStore } from '@/state/garage-store';
import { useGarageUiStore } from '@/state/garage-ui-store';
import { useSearchStore } from '@/state/search-store';
import * as tokens from '@/theme/tokens';

type HomeHeaderProps = {
  animatedStyle: AnimatedStyle<{ transform: { translateY: number }[] }>;
  onHeight: (height: number) => void;
};

const IS_ANDROID = Platform.OS === 'android';

export function HomeHeader({ animatedStyle, onHeight }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [draft, setDraft] = useState('');
  const [searchEditable, setSearchEditable] = useState(true);
  const searchInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const handoffStartedRef = useRef(false);
  const hasHydrated = useGarageStore((state) => state.hasHydrated);
  const cars = useGarageStore((state) => state.cars);
  const selection = useGarageStore((state) => state.selection);
  const openDrawer = useGarageUiStore((state) => state.openDrawer);
  const typeOnHome = useSearchStore((state) => state.typeOnHome);
  const selectedCar =
    selection.type === 'car'
      ? cars.find((car) => car.id === selection.carId)
      : undefined;
  const showGarageControl = hasHydrated && cars.length > 0;
  const showEmptyBanner = hasHydrated && cars.length === 0;

  const goToSearch = useCallback(
    (query: string) => {
      typeOnHome(query);

      if (handoffStartedRef.current) {
        return;
      }

      handoffStartedRef.current = true;
      router.navigate('/search');
    },
    [router, typeOnHome],
  );

  useFocusEffect(
    useCallback(() => {
      handoffStartedRef.current = false;
      setDraft('');
      // Returning from Search: force-drop focus so the keyboard cannot stick.
      setSearchEditable(false);
      searchInputRef.current?.blur();
      Keyboard.dismiss();
      void KeyboardController.dismiss();

      const frame = requestAnimationFrame(() => {
        setSearchEditable(true);
      });

      return () => {
        cancelAnimationFrame(frame);
      };
    }, []),
  );

  return (
    <Animated.View
      collapsable={false}
      onLayout={(event) => {
        onHeight(event.nativeEvent.layout.height);
      }}
      style={[
        {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 2,
          backgroundColor: tokens.colors.navy,
          paddingTop:
            insets.top + (Platform.OS === 'android' ? tokens.space.x8 : 0),
          paddingHorizontal: tokens.space.x16,
          paddingBottom: tokens.space.x16,
        },
        animatedStyle,
      ]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: tokens.space.x12,
        }}
      >
        <View style={{ flexShrink: 0, justifyContent: 'center' }}>
          <AutofixerLogo />
        </View>
        {showGarageControl ? (
          <View
            style={{
              flex: 1,
              minWidth: 0,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <Pressable
              accessibilityRole="button"
              testID="home-car-select"
              onPress={openDrawer}
              style={({ pressed }) => ({
                flexGrow: 0,
                flexShrink: 1,
                minWidth: 0,
                minHeight: 44,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: tokens.space.x8,
                borderRadius: tokens.radius.control,
                backgroundColor: pressed
                  ? tokens.colors.orangePress
                  : tokens.colors.orange,
                paddingHorizontal: tokens.space.x12,
                paddingVertical: tokens.space.x8,
              })}
            >
              <Car color={tokens.colors.surface} size={18} />
              <View
                style={{
                  flexGrow: 0,
                  flexShrink: 1,
                  minWidth: 0,
                  justifyContent: 'center',
                }}
              >
                {selectedCar ? (
                  <>
                    <Text
                      numberOfLines={2}
                      style={{
                        color: tokens.colors.surface,
                        fontSize: 14,
                        fontWeight: '700',
                      }}
                    >
                      {selectedCar.brand} {selectedCar.model}
                    </Text>
                    <Text
                      style={{
                        color: tokens.colors.onOrangeMuted,
                        fontSize: 12,
                        fontWeight: '600',
                      }}
                    >
                      {selectedCar.year}
                    </Text>
                  </>
                ) : (
                  <Text
                    numberOfLines={2}
                    style={{
                      color: tokens.colors.surface,
                      fontSize: 14,
                      fontWeight: '700',
                    }}
                  >
                    {pl.home.allCars}
                  </Text>
                )}
              </View>
              <ChevronRight color={tokens.colors.surface} size={18} />
            </Pressable>
          </View>
        ) : null}
      </View>
      {showEmptyBanner ? (
        <Pressable
          accessibilityRole="button"
          testID="home-empty-garage-banner"
          onPress={openDrawer}
          style={{
            marginTop: tokens.space.x12,
            flexDirection: 'row',
            alignItems: 'center',
            gap: tokens.space.x12,
            borderWidth: 1,
            borderColor: tokens.colors.textOnNavySoft,
            borderRadius: tokens.radius.control,
            backgroundColor: tokens.colors.bannerOnNavy,
            padding: tokens.space.x12,
          }}
        >
          <Car color={tokens.colors.textOnNavy} size={20} />
          <View style={{ flex: 1 }}>
            <Text
              style={[
                tokens.type.cardTitle,
                { color: tokens.colors.textOnNavy },
              ]}
            >
              {pl.home.emptyGarageTitle}
            </Text>
            <Text
              style={[
                tokens.type.caption,
                {
                  color: tokens.colors.textOnNavySoft,
                  marginTop: 2,
                },
              ]}
            >
              {pl.home.emptyGarageSubtitle}
            </Text>
          </View>
          <ChevronRight color={tokens.colors.textOnNavySoft} size={18} />
        </Pressable>
      ) : null}
      <TextInput
        ref={searchInputRef}
        testID="home-search-input"
        accessibilityRole="search"
        accessibilityLabel={pl.home.searchPlaceholder}
        value={draft}
        editable={searchEditable}
        // Android cannot keep the keyboard alive across a tab switch, so open
        // Search on press instead of starting the IME on Home.
        showSoftInputOnFocus={!IS_ANDROID && searchEditable}
        caretHidden={IS_ANDROID}
        placeholder={pl.home.searchPlaceholder}
        placeholderTextColor={tokens.colors.textOnNavySoft}
        autoCapitalize="none"
        autoCorrect={false}
        onPressIn={() => {
          if (IS_ANDROID && searchEditable) {
            goToSearch('');
          }
        }}
        onChangeText={(value) => {
          if (IS_ANDROID) {
            return;
          }

          if (value.length === 0) {
            if (!handoffStartedRef.current) {
              setDraft('');
            }
            return;
          }

          // iOS: keep the full draft while navigating so fast keystrokes are
          // not dropped when the controlled value was cleared mid-handoff.
          setDraft(value);
          goToSearch(value);
        }}
        style={{
          height: 44,
          marginTop: tokens.space.x12,
          borderWidth: 1,
          borderColor: tokens.colors.searchBorder,
          borderRadius: tokens.radius.control,
          backgroundColor: tokens.colors.searchField,
          color: tokens.colors.surface,
          paddingHorizontal: tokens.space.x16,
          fontSize: tokens.type.body.fontSize,
        }}
      />
    </Animated.View>
  );
}
