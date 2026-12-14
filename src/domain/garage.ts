import type { Car, Selection, VehicleTemplate } from './types';
import { getVinInputState, normalizeVinInput } from './vin';

export function sameSelection(a: Selection, b: Selection): boolean {
  if (a.type === 'all' || b.type === 'all') {
    return a.type === b.type;
  }

  return a.carId === b.carId;
}

export function carDisplayName(
  car: Pick<Car, 'brand' | 'model' | 'year'>,
): string {
  return `${car.brand} ${car.model} (${car.year})`;
}

export function sanitizeGarage(cars: Car[], selection: Selection): Selection {
  if (selection.type === 'all') {
    return { type: 'all' };
  }

  if (cars.some((car) => car.id === selection.carId)) {
    return selection;
  }

  return { type: 'all' };
}

export function addCarToGarage(
  cars: readonly Car[],
  vin: string,
  templates: readonly VehicleTemplate[],
  random: () => number,
  createId: () => string,
):
  | { ok: true; cars: Car[]; car: Car }
  | { ok: false; reason: 'invalid' | 'duplicate' } {
  const normalizedVin = normalizeVinInput(vin);
  const state = getVinInputState(
    normalizedVin,
    cars.map((car) => car.vin),
  );

  if (state.status === 'duplicate') {
    return { ok: false, reason: 'duplicate' };
  }

  if (state.status !== 'valid') {
    return { ok: false, reason: 'invalid' };
  }

  const template = templates[Math.floor(random() * templates.length)];
  const car: Car = {
    ...template,
    id: createId(),
    vin: normalizedVin,
  };

  return { ok: true, cars: [car, ...cars], car };
}

export function removeCarFromGarage(
  cars: readonly Car[],
  selection: Selection,
  carId: string,
): { cars: Car[]; selection: Selection; contextChanged: boolean } {
  const exists = cars.some((car) => car.id === carId);
  if (!exists) {
    return { cars: [...cars], selection, contextChanged: false };
  }

  const nextCars = cars.filter((car) => car.id !== carId);
  const removedActiveCar =
    selection.type === 'car' && selection.carId === carId;

  if (removedActiveCar) {
    return {
      cars: nextCars,
      selection: { type: 'all' },
      contextChanged: true,
    };
  }

  return { cars: nextCars, selection, contextChanged: false };
}
