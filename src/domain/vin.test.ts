import { getVinInputState, normalizeVinInput } from './vin';

const fullVin = 'WBA8E9G50GNU12345';

describe('normalizeVinInput', () => {
  it('uppercases a lowercase VIN', () => {
    expect(normalizeVinInput('wba8e9g50gnu12345')).toBe(fullVin);
  });

  it('cuts input to 17 characters', () => {
    expect(normalizeVinInput('WBA8E9G50GNU12345EXTRA')).toHaveLength(17);
  });

  it('keeps a space and the letter I', () => {
    const normalized = normalizeVinInput('WBA I');

    expect(normalized).toContain(' ');
    expect(normalized).toContain('I');
  });
});

describe('getVinInputState', () => {
  it('returns empty for a blank value', () => {
    expect(getVinInputState('', [])).toEqual({ status: 'empty' });
  });

  it('returns incomplete for a short valid VIN', () => {
    expect(getVinInputState('WBA8E9G5', [])).toEqual({ status: 'incomplete' });
  });

  it('returns invalid for a forbidden character', () => {
    expect(getVinInputState('I', [])).toEqual({ status: 'invalid' });
  });

  it('returns invalid when a full-length VIN contains I', () => {
    expect(getVinInputState('WBA8E9G50GNU1234I', [])).toEqual({
      status: 'invalid',
    });
  });

  it('returns valid for a new 17-character VIN', () => {
    expect(getVinInputState(fullVin, [])).toEqual({ status: 'valid' });
  });

  it('returns duplicate when that VIN is already stored', () => {
    expect(getVinInputState(fullVin, [fullVin])).toEqual({
      status: 'duplicate',
    });
  });

  it('treats sixteen characters of an existing VIN as incomplete', () => {
    expect(getVinInputState(fullVin.slice(0, 16), [fullVin])).toEqual({
      status: 'incomplete',
    });
  });

  it('does not treat a VIN longer than 17 characters as valid', () => {
    expect(getVinInputState(`${fullVin}A`, [])).toEqual({
      status: 'incomplete',
    });
  });
});
