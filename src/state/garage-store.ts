import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  addCarToGarage,
  removeCarFromGarage,
  sameSelection,
  sanitizeGarage,
} from '@/domain/garage';
import type { Car, Selection } from '@/domain/types';
import { vehicleTemplates } from '@/mocks/vehicles';
import { createPersistStorage } from '@/state/persist-storage';
import { useSearchStore } from '@/state/search-store';

type GarageStore = {
  cars: Car[];
  selection: Selection;
  hasHydrated: boolean;
  addCar: (vin: string) => ReturnType<typeof addCarToGarage>;
  selectCar: (carId: string) => void;
  selectAll: () => void;
  removeCar: (carId: string) => void;
};

function createCarId(): string {
  return `car-${Math.random().toString(36).slice(2, 10)}`;
}

function isSelection(value: unknown): value is Selection {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const selection = value as { type?: unknown; carId?: unknown };
  if (selection.type === 'all') {
    return true;
  }

  return selection.type === 'car' && typeof selection.carId === 'string';
}

function isCar(value: unknown): value is Car {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const car = value as Record<string, unknown>;
  return (
    typeof car.id === 'string' &&
    typeof car.vin === 'string' &&
    typeof car.brand === 'string' &&
    typeof car.model === 'string' &&
    typeof car.year === 'number' &&
    typeof car.catalogId === 'string' &&
    typeof car.engineType === 'string' &&
    typeof car.fuel === 'string' &&
    typeof car.displacement === 'string' &&
    typeof car.power === 'string'
  );
}

function readPersistedGarage(value: unknown): {
  cars: Car[];
  selection: Selection;
} {
  if (!value || typeof value !== 'object') {
    return { cars: [], selection: { type: 'all' } };
  }

  const record = value as { cars?: unknown; selection?: unknown };
  const cars = Array.isArray(record.cars) ? record.cars.filter(isCar) : [];
  const selection = isSelection(record.selection)
    ? record.selection
    : { type: 'all' as const };

  return { cars, selection: sanitizeGarage(cars, selection) };
}

function clearSearchIfChanged(previous: Selection, next: Selection): void {
  if (!sameSelection(previous, next)) {
    useSearchStore.getState().clear();
  }
}

export const useGarageStore = create<GarageStore>()(
  persist(
    (set, get) => ({
      cars: [],
      selection: { type: 'all' },
      hasHydrated: false,
      addCar: (vin) => {
        const result = addCarToGarage(
          get().cars,
          vin,
          vehicleTemplates,
          Math.random,
          createCarId,
        );

        if (!result.ok) {
          return result;
        }

        const selection: Selection = { type: 'car', carId: result.car.id };
        const previous = get().selection;
        set({ cars: result.cars, selection });
        clearSearchIfChanged(previous, selection);
        return result;
      },
      selectCar: (carId) => {
        const selection: Selection = { type: 'car', carId };
        const previous = get().selection;
        if (sameSelection(previous, selection)) {
          return;
        }

        set({ selection });
        useSearchStore.getState().clear();
      },
      selectAll: () => {
        const selection: Selection = { type: 'all' };
        const previous = get().selection;
        if (sameSelection(previous, selection)) {
          return;
        }

        set({ selection });
        useSearchStore.getState().clear();
      },
      removeCar: (carId) => {
        const result = removeCarFromGarage(get().cars, get().selection, carId);
        set({ cars: result.cars, selection: result.selection });
        if (result.contextChanged) {
          useSearchStore.getState().clear();
        }
      },
    }),
    {
      name: 'autofixer-garage',
      storage: createPersistStorage(),
      partialize: (state) => ({
        cars: state.cars,
        selection: state.selection,
      }),
      merge: (persistedState, currentState) => {
        const persisted = readPersistedGarage(persistedState);
        return {
          ...currentState,
          cars: persisted.cars,
          selection: persisted.selection,
          // Set here, not with setState: persist writes storage on setState and would replace a failed read with the empty initial state.
          hasHydrated: true,
        };
      },
    },
  ),
);
