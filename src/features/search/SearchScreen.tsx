import { useCallback, useRef, type ComponentRef } from 'react';
import {
  Keyboard,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { X } from 'lucide-react-native';
import {
  KeyboardAwareScrollView,
  KeyboardController,
} from 'react-native-keyboard-controller';
import { Screen } from '@/components/ui/Screen';
import { findCategoryName } from '@/domain/catalog';
import { pl } from '@/services/i18n';
import { useSearchStore } from '@/state/search-store';
import * as tokens from '@/theme/tokens';

export function SearchScreen() {
  const query = useSearchStore((state) => state.query);
  const categoryId = useSearchStore((state) => state.categoryId);
  const typeOnSearch = useSearchStore((state) => state.typeOnSearch);
  const clearCategory = useSearchStore((state) => state.clearCategory);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const categoryName = categoryId ? findCategoryName(categoryId) : null;
  const dismissKeyboard = () => {
    Keyboard.dismiss();
    void KeyboardController.dismiss();
  };

  useFocusEffect(
    useCallback(() => {
      const search = useSearchStore.getState();
      const timers: ReturnType<typeof setTimeout>[] = [];

      if (search.shouldFocusQuery) {
        search.consumeFocus();

        const focusSearchInput = () => {
          inputRef.current?.focus();
        };

        // Android tab transitions often drop the first focus() before the
        // destination screen is interactive — retry briefly.
        focusSearchInput();
        if (Platform.OS === 'android') {
          timers.push(setTimeout(focusSearchInput, 32));
          timers.push(setTimeout(focusSearchInput, 120));
        }
      }

      return () => {
        for (const timer of timers) {
          clearTimeout(timer);
        }
        inputRef.current?.blur();
        Keyboard.dismiss();
        void KeyboardController.dismiss();
      };
    }, []),
  );

  return (
    <Screen title={pl.search.title}>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        bottomOffset={tokens.space.x24}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={{ flexGrow: 1 }}>
          <View style={{ marginTop: tokens.space.x16 }}>
            <TextInput
              ref={inputRef}
              testID="search-input"
              accessibilityRole="search"
              accessibilityLabel={pl.search.placeholder}
              value={query}
              placeholder={pl.search.placeholder}
              placeholderTextColor={tokens.colors.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={typeOnSearch}
              style={{
                height: 44,
                borderWidth: 1,
                borderColor: tokens.colors.borderLight,
                borderRadius: tokens.radius.control,
                backgroundColor: tokens.colors.surface,
                color: tokens.colors.navy,
                paddingLeft: tokens.space.x16,
                paddingRight: query.length > 0 ? 44 : tokens.space.x16,
                fontSize: tokens.type.body.fontSize,
              }}
            />
            {query.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={pl.search.clearQuery}
                onPress={() => {
                  typeOnSearch('');
                  inputRef.current?.focus();
                }}
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  width: 44,
                  height: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X color={tokens.colors.textSecondary} size={16} />
              </Pressable>
            ) : null}
          </View>
          {categoryName ? (
            <View style={{ marginTop: tokens.space.x16 }}>
              <Text
                style={[
                  tokens.type.fieldLabel,
                  { color: tokens.colors.textSecondary },
                ]}
              >
                {pl.search.filters}
              </Text>
              <View
                style={{
                  alignSelf: 'flex-start',
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: tokens.space.x8,
                  borderWidth: 1,
                  borderColor: tokens.colors.borderLight,
                  borderRadius: tokens.radius.headerChip,
                  backgroundColor: tokens.colors.surface,
                  paddingLeft: tokens.space.x12,
                }}
              >
                <Text style={[tokens.type.body, { color: tokens.colors.navy }]}>
                  {categoryName}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={pl.search.removeFilter}
                  testID="search-filter-remove"
                  onPress={clearCategory}
                  style={{
                    width: 44,
                    height: 44,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X color={tokens.colors.navy} size={16} />
                </Pressable>
              </View>
            </View>
          ) : null}
          <Text
            style={[
              tokens.type.body,
              {
                color: tokens.colors.textSecondary,
                marginTop: tokens.space.x24,
              },
            ]}
          >
            {pl.search.empty}
          </Text>
          <Pressable
            accessible={false}
            onPress={dismissKeyboard}
            style={{ flexGrow: 1 }}
          />
        </View>
      </KeyboardAwareScrollView>
    </Screen>
  );
}
