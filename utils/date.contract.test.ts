import { expect, it } from 'vitest';
import { parseDateParam } from './date';

it("handles leap day route date", () => {
  expect(parseDateParam("2028-02-29")).toEqual("2028-02-29");
});

it("handles leap century route date", () => {
  expect(parseDateParam("2000-02-29")).toEqual("2000-02-29");
});

it("handles non leap century route date", () => {
  expect(parseDateParam("2100-02-29")).toEqual(null);
});

it("handles non leap year route date", () => {
  expect(parseDateParam("2026-02-29")).toEqual(null);
});

it("handles April overflow route date", () => {
  expect(parseDateParam("2026-04-31")).toEqual(null);
});

it("handles year end route date", () => {
  expect(parseDateParam("2026-12-31")).toEqual("2026-12-31");
});

it("handles zero month route date", () => {
  expect(parseDateParam("2026-00-10")).toEqual(null);
});

it("handles month overflow route date", () => {
  expect(parseDateParam("2026-13-01")).toEqual(null);
});

it("handles zero day route date", () => {
  expect(parseDateParam("2026-01-00")).toEqual(null);
});

it("handles day overflow route date", () => {
  expect(parseDateParam("2026-01-32")).toEqual(null);
});

it("handles unpadded month route date", () => {
  expect(parseDateParam("2026-1-01")).toEqual(null);
});

it("handles unpadded day route date", () => {
  expect(parseDateParam("2026-01-1")).toEqual(null);
});

it("handles leading space route date", () => {
  expect(parseDateParam(" 2026-01-01")).toEqual(null);
});

it("handles timestamp instead of date route date", () => {
  expect(parseDateParam("2026-01-01T00:00:00Z")).toEqual(null);
});

it("handles empty date route date", () => {
  expect(parseDateParam("")).toEqual(null);
});
