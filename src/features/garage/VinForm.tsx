import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { IconButton } from '@/components/ui/IconButton';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { carDisplayName } from '@/domain/garage';
import { getVinInputState, normalizeVinInput } from '@/domain/vin';
import { useHaptic } from '@/hooks/use-haptic';
import { pl } from '@/services/i18n';
import { useGarageStore } from '@/state/garage-store';
import { useGarageUiStore } from '@/state/garage-ui-store';
import { useToastStore } from '@/state/toast-store';
import * as tokens from '@/theme/tokens';

export function VinForm() {
  const [value, setValue] = useState('');
  const cars = useGarageStore((state) => state.cars);
  const addCar = useGarageStore((state) => state.addCar);
  const showList = useGarageUiStore((state) => state.showList);
  const closeDrawer = useGarageUiStore((state) => state.closeDrawer);
  const showToast = useToastStore((state) => state.showToast);
  const triggerHaptic = useHaptic();
  const inputState = getVinInputState(
    value,
    cars.map((car) => car.vin),
  );
  const hasFieldError =
    inputState.status === 'invalid' || inputState.status === 'duplicate';
  const message =
    inputState.status === 'invalid'
      ? pl.garage.vinInvalid
      : inputState.status === 'duplicate'
        ? pl.garage.vinDuplicate
        : pl.garage.vinHint;

  function submitVin() {
    const result = addCar(value);
    if (!result.ok) {
      return;
    }

    triggerHaptic('light');
    showToast(pl.garage.addedToast(carDisplayName(result.car)));
    closeDrawer();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: tokens.space.x8,
          }}
        >
          <IconButton
            testID="vin-back"
            accessibilityLabel={pl.garage.back}
            icon={<ChevronLeft color={tokens.colors.navy} size={22} />}
            onPress={showList}
          />
          <Text
            accessibilityRole="header"
            numberOfLines={1}
            style={[
              tokens.type.sectionTitle,
              { flex: 1, color: tokens.colors.navy },
            ]}
          >
            {pl.garage.addCar}
          </Text>
        </View>
        <Text
          style={[
            tokens.type.fieldLabel,
            {
              marginTop: tokens.space.x16,
              color: tokens.colors.navy,
            },
          ]}
        >
          {pl.garage.vinLabel}
        </Text>
        <TextInput
          testID="vin-input"
          accessibilityLabel={pl.garage.vinLabel}
          value={value}
          placeholder={pl.garage.vinPlaceholder}
          placeholderTextColor={tokens.colors.textSecondary}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={17}
          onChangeText={(nextValue) => {
            setValue(normalizeVinInput(nextValue));
          }}
          style={{
            height: 48,
            marginTop: tokens.space.x8,
            borderWidth: 1,
            borderColor: hasFieldError
              ? tokens.colors.error
              : tokens.colors.borderLight,
            borderRadius: tokens.radius.control,
            backgroundColor: hasFieldError
              ? tokens.colors.errorBg
              : tokens.colors.surface,
            color: tokens.colors.navy,
            paddingHorizontal: tokens.space.x16,
            fontSize: tokens.type.body.fontSize,
          }}
        />
        <Text
          accessibilityLiveRegion="polite"
          style={[
            tokens.type.caption,
            {
              marginTop: tokens.space.x8,
              color: hasFieldError
                ? tokens.colors.error
                : tokens.colors.textSecondary,
            },
          ]}
        >
          {message}
        </Text>
        <View style={{ flexGrow: 1 }} />
        <PrimaryButton
          testID="vin-submit"
          label={pl.garage.add}
          disabled={inputState.status !== 'valid'}
          onPress={submitVin}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
