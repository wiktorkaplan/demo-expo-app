import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  MoveRight,
  Car,
  ChevronDown,
  ChevronUp,
  Trash2,
  X,
} from 'lucide-react-native';
import Animated, {
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from '@/components/ui/IconButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { carDisplayName } from '@/domain/garage';
import type { Car as GarageCar } from '@/domain/types';
import { VinForm } from '@/features/garage/VinForm';
import { useHaptic } from '@/hooks/use-haptic';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { pl } from '@/services/i18n';
import { useGarageStore } from '@/state/garage-store';
import { useGarageUiStore } from '@/state/garage-ui-store';
import { useToastStore } from '@/state/toast-store';
import * as tokens from '@/theme/tokens';

function confirmActiveSelection(
  displayName: string,
  activate: () => void,
  triggerHaptic: (kind: 'light' | 'medium') => void,
  showToast: (message: string) => void,
  closeDrawer: () => void,
) {
  activate();
  triggerHaptic('light');
  showToast(pl.garage.selectedToast(displayName));
  closeDrawer();
}

const PANEL_SLIDE_MS = 240;

export function GaragePanel() {
  const view = useGarageUiStore((state) => state.view);
  const insets = useSafeAreaInsets();
  const reduceMotion = useReduceMotion();
  const [transitionsEnabled, setTransitionsEnabled] = useState(false);
  const duration = reduceMotion ? 0 : PANEL_SLIDE_MS;

  if (!transitionsEnabled && view === 'vin') {
    setTransitionsEnabled(true);
  }

  return (
    <View
      testID="garage-drawer"
      style={{
        flex: 1,
        backgroundColor: tokens.colors.canvas,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingHorizontal: tokens.space.x16,
      }}
    >
      <View style={{ flex: 1, overflow: 'hidden' }}>
        {view === 'vin' ? (
          <Animated.View
            key="vin"
            entering={
              transitionsEnabled ? SlideInRight.duration(duration) : undefined
            }
            exiting={SlideOutRight.duration(duration)}
            style={StyleSheet.absoluteFill}
          >
            <VinForm />
          </Animated.View>
        ) : (
          <Animated.View
            key="list"
            entering={
              transitionsEnabled ? SlideInLeft.duration(duration) : undefined
            }
            exiting={SlideOutLeft.duration(duration)}
            style={StyleSheet.absoluteFill}
          >
            <GarageList />
          </Animated.View>
        )}
      </View>
    </View>
  );
}

function GarageList() {
  const cars = useGarageStore((state) => state.cars);
  const selection = useGarageStore((state) => state.selection);
  const selectAll = useGarageStore((state) => state.selectAll);
  const closeDrawer = useGarageUiStore((state) => state.closeDrawer);
  const showVinForm = useGarageUiStore((state) => state.showVinForm);
  const showToast = useToastStore((state) => state.showToast);
  const triggerHaptic = useHaptic();
  const allCarsActive = selection.type === 'all';

  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: tokens.space.x8,
        }}
      >
        <Text
          accessibilityRole="header"
          numberOfLines={1}
          style={[
            tokens.type.sectionTitle,
            { flex: 1, color: tokens.colors.navy },
          ]}
        >
          {pl.garage.title}
        </Text>
        <IconButton
          testID="garage-close"
          accessibilityLabel={pl.garage.close}
          icon={<X color={tokens.colors.navy} size={22} />}
          onPress={closeDrawer}
        />
      </View>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          gap: tokens.space.x8,
          paddingVertical: tokens.space.x8,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View
          accessibilityState={{ selected: allCarsActive }}
          testID="garage-all-cars"
          style={[
            tileStyle(allCarsActive),
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: tokens.space.x8,
            },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text
              style={[tokens.type.cardTitle, { color: tokens.colors.navy }]}
            >
              {pl.garage.allCars}
            </Text>
            <Text
              style={[
                tokens.type.caption,
                { color: tokens.colors.textSecondary, marginTop: 2 },
              ]}
            >
              {pl.garage.allCarsHint}
            </Text>
          </View>
          {allCarsActive ? null : (
            <IconButton
              testID="garage-all-cars-choose"
              accessibilityLabel={pl.garage.choose}
              icon={<MoveRight color={tokens.colors.navy} size={22} />}
              onPress={() => {
                confirmActiveSelection(
                  pl.garage.allCars,
                  selectAll,
                  triggerHaptic,
                  showToast,
                  closeDrawer,
                );
              }}
            />
          )}
        </View>
        {cars.map((car) => (
          <CarRow key={car.id} car={car} />
        ))}
      </ScrollView>
      <Pressable
        accessibilityRole="button"
        testID="garage-add"
        onPress={showVinForm}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: tokens.space.x12,
          marginTop: tokens.space.x8,
          borderRadius: tokens.radius.card,
          backgroundColor: tokens.colors.orange,
          padding: 14,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <Car color={tokens.colors.surface} size={36} />
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: tokens.colors.surface,
              fontSize: 16,
              fontWeight: '700',
            }}
          >
            {pl.garage.addCar}
          </Text>
          <Text
            style={[
              tokens.type.caption,
              { color: tokens.colors.onOrangeMuted, marginTop: 2 },
            ]}
          >
            {pl.garage.addCarHint}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

function CarRow({ car }: { car: GarageCar }) {
  const selection = useGarageStore((state) => state.selection);
  const selectCar = useGarageStore((state) => state.selectCar);
  const removeCar = useGarageStore((state) => state.removeCar);
  const expandedCarId = useGarageUiStore((state) => state.expandedCarId);
  const deleteCandidateId = useGarageUiStore(
    (state) => state.deleteCandidateId,
  );
  const toggleExpanded = useGarageUiStore((state) => state.toggleExpanded);
  const askDelete = useGarageUiStore((state) => state.askDelete);
  const cancelDelete = useGarageUiStore((state) => state.cancelDelete);
  const clearExpanded = useGarageUiStore((state) => state.clearExpanded);
  const closeDrawer = useGarageUiStore((state) => state.closeDrawer);
  const showToast = useToastStore((state) => state.showToast);
  const triggerHaptic = useHaptic();
  const active = selection.type === 'car' && selection.carId === car.id;
  const expanded = expandedCarId === car.id;
  const confirmingDelete = expanded && deleteCandidateId === car.id;

  function chooseThisCar() {
    if (active) {
      return;
    }

    confirmActiveSelection(
      carDisplayName(car),
      () => {
        selectCar(car.id);
      },
      triggerHaptic,
      showToast,
      closeDrawer,
    );
  }

  return (
    <View style={tileStyle(active)}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: tokens.space.x8,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={expanded ? pl.garage.collapse : pl.garage.expand}
          accessibilityState={{ expanded, selected: active }}
          testID={`car-row-${car.id}`}
          onPress={() => {
            toggleExpanded(car.id);
          }}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            gap: tokens.space.x8,
          }}
        >
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={{
              width: 18,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {expanded ? (
              <ChevronUp color={tokens.colors.textSecondary} size={16} />
            ) : (
              <ChevronDown color={tokens.colors.textSecondary} size={16} />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text
              numberOfLines={1}
              style={[tokens.type.cardTitle, { color: tokens.colors.navy }]}
            >
              {carDisplayName(car)}
            </Text>
            <Text
              numberOfLines={1}
              style={{
                marginTop: 2,
                color: tokens.colors.textSecondary,
                fontSize: 13,
              }}
            >
              {pl.garage.vinLine(car.vin)}
            </Text>
          </View>
        </Pressable>
        {!expanded && !active ? (
          <IconButton
            testID={`car-choose-${car.id}`}
            accessibilityLabel={pl.garage.choose}
            icon={<MoveRight color={tokens.colors.navy} size={22} />}
            onPress={chooseThisCar}
          />
        ) : (
          <View style={{ width: 48 }} />
        )}
      </View>
      {expanded ? (
        <View style={{ marginTop: tokens.space.x12, gap: tokens.space.x4 }}>
          <DetailLine label={pl.garage.engineType} value={car.engineType} />
          <DetailLine label={pl.garage.fuel} value={car.fuel} />
          <DetailLine label={pl.garage.displacement} value={car.displacement} />
          <DetailLine label={pl.garage.power} value={car.power} />
          {confirmingDelete ? (
            <View style={{ marginTop: tokens.space.x12, gap: tokens.space.x8 }}>
              <Text style={[tokens.type.body, { color: tokens.colors.navy }]}>
                {pl.garage.confirmQuestion}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: tokens.space.x8,
                }}
              >
                <View style={{ flex: 1 }}>
                  <SecondaryButton
                    testID="delete-car-cancel"
                    label={pl.garage.cancel}
                    onPress={cancelDelete}
                  />
                </View>
                <Pressable
                  accessibilityRole="button"
                  testID="delete-car-confirm"
                  onPress={() => {
                    removeCar(car.id);
                    clearExpanded(car.id);
                    cancelDelete();
                  }}
                  style={({ pressed }) => ({
                    flex: 1,
                    height: 48,
                    borderRadius: tokens.radius.control,
                    backgroundColor: tokens.colors.errorBg,
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <Text
                    style={[tokens.type.button, { color: tokens.colors.error }]}
                  >
                    {pl.garage.confirmYes}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: tokens.space.x8,
                marginTop: tokens.space.x8,
              }}
            >
              {active ? null : (
                <View style={{ flex: 1 }}>
                  <SecondaryButton
                    testID={`car-choose-${car.id}`}
                    label={pl.garage.choose}
                    icon={<MoveRight color={tokens.colors.navy} size={18} />}
                    onPress={chooseThisCar}
                  />
                </View>
              )}
              <IconButton
                testID={`car-delete-${car.id}`}
                accessibilityLabel={pl.garage.delete}
                icon={<Trash2 color={tokens.colors.navy} size={22} />}
                onPress={() => {
                  askDelete(car.id);
                }}
              />
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

function DetailLine({ label, value }: { label: string; value: string }) {
  return (
    <Text style={[tokens.type.caption, { color: tokens.colors.textSecondary }]}>
      {label}: {value}
    </Text>
  );
}

function tileStyle(active: boolean) {
  return {
    borderWidth: 2,
    borderColor: active ? tokens.colors.orange : 'transparent',
    backgroundColor: active ? tokens.colors.tint : tokens.colors.surface,
    borderRadius: tokens.radius.carRow,
    padding: 14,
  };
}
