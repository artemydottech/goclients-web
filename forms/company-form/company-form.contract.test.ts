import { expect, it } from 'vitest';
import { companyFormSchema } from './company-form.validation';

const valid = {"name": "Salon", "address": "", "schedule": "", "timezone": "UTC", "site": "", "logo": "", "telegram": "", "vk": "", "whatsapp": ""};

it("company-form accepts name at emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(200) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("😀".repeat(200));
});
