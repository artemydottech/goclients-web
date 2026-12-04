import { expect, it } from 'vitest';
import { parseAmountMinor } from './money';

it("handles comma kopek payment input", () => {
  expect(parseAmountMinor("0,01")).toEqual(1);
});

it("handles whole ruble payment input", () => {
  expect(parseAmountMinor("1")).toEqual(100);
});
