import type { VinInputState } from './types';

const VIN_CHARACTER = /^[A-HJ-NPR-Z0-9]$/;

export function normalizeVinInput(value: string): string {
  return value.toUpperCase().slice(0, 17);
}

export function getVinInputState(
  value: string,
  existingVins: readonly string[],
): VinInputState {
  if (value.length === 0) {
    return { status: 'empty' };
  }

  for (const character of value) {
    if (!VIN_CHARACTER.test(character)) {
      return { status: 'invalid' };
    }
  }

  if (value.length !== 17) {
    return { status: 'incomplete' };
  }

  if (existingVins.includes(value)) {
    return { status: 'duplicate' };
  }

  return { status: 'valid' };
}
