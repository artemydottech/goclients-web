import { it, expect } from 'vitest';
import { parseAmountMinor } from './money';
it('parses decimal amounts without floating point rounding', () => {
  expect(parseAmountMinor('12,34')).toBe(1234);
  expect(parseAmountMinor('0.01')).toBe(1);
  for (const value of ['1.234', '-1', '1e3', 'NaN', '0', '900719925474099.99'])
    expect(parseAmountMinor(value)).toBeNull();
});
