import { vehicleTemplates as templates } from '../mocks/vehicles';
import {
  addCarToGarage,
  carDisplayName,
  removeCarFromGarage,
  sameSelection,
  sanitizeGarage,
} from './garage';
import type { Car, VehicleTemplate } from './types';

const bmwVin = 'WBA8E9G50GNU12345';
const audiVin = 'WAUZZZ8K9BA123456';

function car(id: string, vin: string, template: VehicleTemplate): Car {
  return { ...template, id, vin };
}

describe('addCarToGarage', () => {
  it('inserts a BMW at index 0 and returns that car', () => {
    const result = addCarToGarage(
      [],
      bmwVin,
      templates,
      () => 0,
      () => 'car-1',
    );

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.cars[0]).toMatchObject({
      id: 'car-1',
      brand: 'BMW',
      model: 'Seria 3',
      year: 2020,
      catalogId: 'bmw-3',
    });
    expect(result.car).toBe(result.cars[0]);
  });

  it('puts the second car at index 0 and shifts the first car down', () => {
    const first = addCarToGarage(
      [],
      bmwVin,
      templates,
      () => 0,
      () => 'car-1',
    );
    if (!first.ok) {
      throw new Error('expected the first car to be added');
    }

    const second = addCarToGarage(
      first.cars,
      audiVin,
      templates,
      () => 0.99,
      () => 'car-2',
    );

    expect(second.ok).toBe(true);
    if (!second.ok) {
      return;
    }

    expect(second.cars.map((item) => item.id)).toEqual(['car-2', 'car-1']);
    expect(second.cars[0]).toMatchObject({
      brand: 'Audi',
      catalogId: 'audi-a4',
    });
  });

  it('rejects a duplicate VIN without changing the list', () => {
    const first = addCarToGarage(
      [],
      bmwVin,
      templates,
      () => 0,
      () => 'car-1',
    );
    if (!first.ok) {
      throw new Error('expected the first car to be added');
    }

    const duplicate = addCarToGarage(
      first.cars,
      bmwVin,
      templates,
      () => 0,
      () => 'car-2',
    );

    expect(duplicate).toEqual({ ok: false, reason: 'duplicate' });
    expect(first.cars).toHaveLength(1);
  });

  it('rejects a VIN made only of the letter I', () => {
    expect(
      addCarToGarage(
        [],
        'I'.repeat(17),
        templates,
        () => 0,
        () => 'car-1',
      ),
    ).toEqual({ ok: false, reason: 'invalid' });
  });

  it('can assign a different catalog after the same VIN is removed', () => {
    const first = addCarToGarage(
      [],
      bmwVin,
      templates,
      () => 0,
      () => 'car-1',
    );
    if (!first.ok) {
      throw new Error('expected the first car to be added');
    }

    const removed = removeCarFromGarage(
      first.cars,
      { type: 'car', carId: 'car-1' },
      'car-1',
    );
    const again = addCarToGarage(
      removed.cars,
      bmwVin,
      templates,
      () => 0.99,
      () => 'car-2',
    );

    expect(again.ok).toBe(true);
    if (!again.ok) {
      return;
    }

    expect(again.car.catalogId).not.toBe(first.car.catalogId);
    expect(again.car.catalogId).toBe('audi-a4');
  });
});

describe('removeCarFromGarage', () => {
  const bmw = car('car-1', bmwVin, templates[0]);
  const audi = car('car-2', audiVin, templates[3]);

  it('clears the selection when the active car is removed', () => {
    const result = removeCarFromGarage(
      [bmw, audi],
      { type: 'car', carId: 'car-1' },
      'car-1',
    );

    expect(result.selection).toEqual({ type: 'all' });
    expect(result.contextChanged).toBe(true);
    expect(result.cars.map((item) => item.id)).toEqual(['car-2']);
  });

  it('keeps the selection when another car is removed', () => {
    const result = removeCarFromGarage(
      [bmw, audi],
      { type: 'car', carId: 'car-1' },
      'car-2',
    );

    expect(result.selection).toEqual({ type: 'car', carId: 'car-1' });
    expect(result.contextChanged).toBe(false);
    expect(result.cars.map((item) => item.id)).toEqual(['car-1']);
  });

  it('leaves an unknown id unchanged', () => {
    const cars = [bmw, audi];
    const selection = { type: 'car' as const, carId: 'car-1' };
    const result = removeCarFromGarage(cars, selection, 'missing');

    expect(result.cars).toHaveLength(cars.length);
    expect(result.cars.map((item) => item.id)).toEqual(['car-1', 'car-2']);
    expect(result.selection).toEqual(selection);
    expect(result.contextChanged).toBe(false);
  });
});

describe('sanitizeGarage', () => {
  const bmw = car('car-1', bmwVin, templates[0]);

  it('keeps all even when cars exist', () => {
    expect(sanitizeGarage([bmw], { type: 'all' })).toEqual({ type: 'all' });
  });

  it('keeps a car selection that is still on the list', () => {
    expect(sanitizeGarage([bmw], { type: 'car', carId: 'car-1' })).toEqual({
      type: 'car',
      carId: 'car-1',
    });
  });

  it('falls back to all when the selected car is missing', () => {
    expect(sanitizeGarage([bmw], { type: 'car', carId: 'missing' })).toEqual({
      type: 'all',
    });
  });
});

describe('car display and selection', () => {
  it('formats a BMW display name', () => {
    expect(carDisplayName({ brand: 'BMW', model: 'Seria 3', year: 2020 })).toBe(
      'BMW Seria 3 (2020)',
    );
  });

  it('distinguishes all from a specific car', () => {
    expect(sameSelection({ type: 'all' }, { type: 'all' })).toBe(true);
    expect(
      sameSelection({ type: 'all' }, { type: 'car', carId: 'car-1' }),
    ).toBe(false);
    expect(
      sameSelection(
        { type: 'car', carId: 'car-1' },
        { type: 'car', carId: 'car-1' },
      ),
    ).toBe(true);
    expect(
      sameSelection(
        { type: 'car', carId: 'car-1' },
        { type: 'car', carId: 'car-2' },
      ),
    ).toBe(false);
  });
});
