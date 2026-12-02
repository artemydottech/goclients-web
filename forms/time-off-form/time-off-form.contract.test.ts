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
