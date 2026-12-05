import { expect, it } from 'vitest';
import { parseAmountMinor } from './money';

it("handles comma kopek payment input", () => {
  expect(parseAmountMinor("0,01")).toEqual(1);
});

it("handles whole ruble payment input", () => {
  expect(parseAmountMinor("1")).toEqual(100);
});

it("handles one decimal payment input", () => {
  expect(parseAmountMinor("1.2")).toEqual(120);
});

it("handles comma decimals payment input", () => {
  expect(parseAmountMinor("1,20")).toEqual(120);
});

it("handles leading zeroes payment input", () => {
  expect(parseAmountMinor("0001.20")).toEqual(120);
});

it("handles outer whitespace payment input", () => {
  expect(parseAmountMinor(" 12.34 ")).toEqual(1234);
});

it("handles maximum safe amount payment input", () => {
  expect(parseAmountMinor("90071992547409.91")).toEqual(9007199254740991);
});

it("handles unsafe amount payment input", () => {
  expect(parseAmountMinor("90071992547409.92")).toEqual(null);
});

it("handles zero decimals payment input", () => {
  expect(parseAmountMinor("0.00")).toEqual(null);
});

it("handles positive sign payment input", () => {
  expect(parseAmountMinor("+1")).toEqual(null);
});

it("handles negative kopek payment input", () => {
  expect(parseAmountMinor("-0.01")).toEqual(null);
});

it("handles exponent payment input", () => {
  expect(parseAmountMinor("1e2")).toEqual(null);
});

it("handles numeric separator payment input", () => {
  expect(parseAmountMinor("1_000")).toEqual(null);
});

it("handles group separator payment input", () => {
  expect(parseAmountMinor("1 000")).toEqual(null);
});

it("handles third decimal payment input", () => {
  expect(parseAmountMinor("1.001")).toEqual(null);
});

it("handles missing whole part payment input", () => {
  expect(parseAmountMinor(".50")).toEqual(null);
});

it("handles missing decimal part payment input", () => {
  expect(parseAmountMinor("1.")).toEqual(null);
});

it("handles non ASCII digits payment input", () => {
  expect(parseAmountMinor("١٢")).toEqual(null);
});

it("handles empty amount payment input", () => {
  expect(parseAmountMinor("")).toEqual(null);
});

it("handles NaN amount payment input", () => {
  expect(parseAmountMinor("NaN")).toEqual(null);
});

it("handles infinite amount payment input", () => {
  expect(parseAmountMinor("Infinity")).toEqual(null);
});
