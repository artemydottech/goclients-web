import { expect, it } from 'vitest';
import { timeOffFormSchema } from './time-off-form.validation';

const valid = {"starts_on": "2030-01-01", "ends_on": "2030-01-01", "reason": "Vacation"};

it("time-off-form accepts reason at emoji limit", () => {
  const input = { ...valid, reason: "😀".repeat(200) };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.reason).toEqual("😀".repeat(200));
});

it("time-off-form rejects reason above emoji limit", () => {
  const input = { ...valid, reason: "😀".repeat(201) };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['reason'] })]));
});

it("time-off-form accepts reason at cyrillic limit", () => {
  const input = { ...valid, reason: "я".repeat(200) };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.reason).toEqual("я".repeat(200));
});

it("time-off-form rejects reason above cyrillic limit", () => {
  const input = { ...valid, reason: "я".repeat(201) };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['reason'] })]));
});

it("time-off-form rejects null reason", () => {
  const input = { ...valid, reason: null };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['reason'] })]));
});

it("time-off-form rejects numeric reason", () => {
  const input = { ...valid, reason: 123 };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['reason'] })]));
});

it("time-off-form handles unicode blank reason", () => {
  const input = { ...valid, reason: " \t" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['reason'] })]));
});

it("time-off-form accepts leap day start", () => {
  const input = { ...valid, starts_on: "2028-02-29" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.starts_on).toEqual("2028-02-29");
});

it("time-off-form rejects non leap February", () => {
  const input = { ...valid, starts_on: "2027-02-29" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['starts_on'] })]));
});

it("time-off-form rejects April overflow", () => {
  const input = { ...valid, starts_on: "2026-04-31" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['starts_on'] })]));
});

it("time-off-form rejects zero month", () => {
  const input = { ...valid, starts_on: "2026-00-01" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['starts_on'] })]));
});

it("time-off-form rejects zero day", () => {
  const input = { ...valid, starts_on: "2026-01-00" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['starts_on'] })]));
});

it("time-off-form rejects reversed interval", () => {
  const input = { ...valid, ends_on: "2026-01-01" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['ends_on'] })]));
});

it("time-off-form accepts same day interval", () => {
  const input = { ...valid, ends_on: "2030-01-01" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.ends_on).toEqual("2030-01-01");
});

it("time-off-form rejects unpadded month", () => {
  const input = { ...valid, starts_on: "2026-1-01" };
  const result = timeOffFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['starts_on'] })]));
});
