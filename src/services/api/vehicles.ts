import type { VehicleTemplate } from '@/domain/types';

export const vehicleTemplates: readonly VehicleTemplate[] = [
  {
    brand: 'BMW',
    model: 'Seria 3',
    year: 2020,
    catalogId: 'bmw-3',
    engineType: 'R4',
    fuel: 'Benzyna',
    displacement: '2.0',
    power: '135 kW',
  },
  {
    brand: 'Volkswagen',
    model: 'Golf',
    year: 2018,
    catalogId: 'vw-golf',
    engineType: 'R4',
    fuel: 'Benzyna',
    displacement: '1.5',
    power: '110 kW',
  },
  {
    brand: 'Toyota',
    model: 'Corolla',
    year: 2019,
    catalogId: 'toyota-corolla',
    engineType: 'R4',
    fuel: 'Hybryda',
    displacement: '1.8',
    power: '90 kW',
  },
  {
    brand: 'Audi',
    model: 'A4',
    year: 2021,
    catalogId: 'audi-a4',
    engineType: 'R4',
    fuel: 'Diesel',
    displacement: '2.0',
    power: '140 kW',
  },
];
