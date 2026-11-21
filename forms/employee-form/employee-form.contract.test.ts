import { expect, it } from 'vitest';
import { employeeFormSchema } from './employee-form.validation';

const valid = {"name": "Anna", "surname": "Ivanova", "position": "", "avatar": ""};

it("employee-form accepts name at emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(200) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("😀".repeat(200));
});
