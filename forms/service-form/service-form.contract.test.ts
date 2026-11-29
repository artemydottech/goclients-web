import { expect, it } from 'vitest';
import { serviceFormSchema } from './service-form.validation';

const valid = {"name": "Cut", "description": "", "duration": 60, "price": 1000};

it("service-form accepts name at emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(200) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("😀".repeat(200));
});
