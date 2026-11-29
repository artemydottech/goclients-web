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

it("company-form rejects name above emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(201) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("company-form accepts name at cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(200) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("я".repeat(200));
});

it("company-form rejects name above cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(201) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("company-form rejects null name", () => {
  const input = { ...valid, name: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("company-form rejects numeric name", () => {
  const input = { ...valid, name: 123 };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("company-form handles unicode blank name", () => {
  const input = { ...valid, name: " \t" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("company-form accepts address at emoji limit", () => {
  const input = { ...valid, address: "😀".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.address).toEqual("😀".repeat(500));
});

it("company-form rejects address above emoji limit", () => {
  const input = { ...valid, address: "😀".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['address'] })]));
});

it("company-form accepts address at cyrillic limit", () => {
  const input = { ...valid, address: "я".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.address).toEqual("я".repeat(500));
});

it("company-form rejects address above cyrillic limit", () => {
  const input = { ...valid, address: "я".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['address'] })]));
});

it("company-form rejects null address", () => {
  const input = { ...valid, address: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['address'] })]));
});

it("company-form rejects numeric address", () => {
  const input = { ...valid, address: 123 };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['address'] })]));
});

it("company-form handles unicode blank address", () => {
  const input = { ...valid, address: " \t" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.address).toEqual("");
});

it("company-form accepts schedule at emoji limit", () => {
  const input = { ...valid, schedule: "😀".repeat(1000) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.schedule).toEqual("😀".repeat(1000));
});

it("company-form rejects schedule above emoji limit", () => {
  const input = { ...valid, schedule: "😀".repeat(1001) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['schedule'] })]));
});

it("company-form accepts schedule at cyrillic limit", () => {
  const input = { ...valid, schedule: "я".repeat(1000) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.schedule).toEqual("я".repeat(1000));
});

it("company-form rejects schedule above cyrillic limit", () => {
  const input = { ...valid, schedule: "я".repeat(1001) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['schedule'] })]));
});

it("company-form rejects null schedule", () => {
  const input = { ...valid, schedule: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['schedule'] })]));
});

it("company-form rejects numeric schedule", () => {
  const input = { ...valid, schedule: 123 };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['schedule'] })]));
});

it("company-form handles unicode blank schedule", () => {
  const input = { ...valid, schedule: " \t" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.schedule).toEqual("");
});

it("company-form accepts telegram at emoji limit", () => {
  const input = { ...valid, telegram: "😀".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.telegram).toEqual("😀".repeat(500));
});

it("company-form rejects telegram above emoji limit", () => {
  const input = { ...valid, telegram: "😀".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['telegram'] })]));
});

it("company-form accepts telegram at cyrillic limit", () => {
  const input = { ...valid, telegram: "я".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.telegram).toEqual("я".repeat(500));
});

it("company-form rejects telegram above cyrillic limit", () => {
  const input = { ...valid, telegram: "я".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['telegram'] })]));
});

it("company-form rejects null telegram", () => {
  const input = { ...valid, telegram: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['telegram'] })]));
});

it("company-form rejects numeric telegram", () => {
  const input = { ...valid, telegram: 123 };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['telegram'] })]));
});

it("company-form handles unicode blank telegram", () => {
  const input = { ...valid, telegram: " \t" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.telegram).toEqual("");
});

it("company-form accepts vk at emoji limit", () => {
  const input = { ...valid, vk: "😀".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.vk).toEqual("😀".repeat(500));
});

it("company-form rejects vk above emoji limit", () => {
  const input = { ...valid, vk: "😀".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['vk'] })]));
});

it("company-form accepts vk at cyrillic limit", () => {
  const input = { ...valid, vk: "я".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.vk).toEqual("я".repeat(500));
});

it("company-form rejects vk above cyrillic limit", () => {
  const input = { ...valid, vk: "я".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['vk'] })]));
});

it("company-form rejects null vk", () => {
  const input = { ...valid, vk: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['vk'] })]));
});

it("company-form rejects numeric vk", () => {
  const input = { ...valid, vk: 123 };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['vk'] })]));
});

it("company-form handles unicode blank vk", () => {
  const input = { ...valid, vk: " \t" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.vk).toEqual("");
});

it("company-form accepts whatsapp at emoji limit", () => {
  const input = { ...valid, whatsapp: "😀".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.whatsapp).toEqual("😀".repeat(500));
});

it("company-form rejects whatsapp above emoji limit", () => {
  const input = { ...valid, whatsapp: "😀".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['whatsapp'] })]));
});

it("company-form accepts whatsapp at cyrillic limit", () => {
  const input = { ...valid, whatsapp: "я".repeat(500) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.whatsapp).toEqual("я".repeat(500));
});

it("company-form rejects whatsapp above cyrillic limit", () => {
  const input = { ...valid, whatsapp: "я".repeat(501) };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['whatsapp'] })]));
});

it("company-form rejects null whatsapp", () => {
  const input = { ...valid, whatsapp: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['whatsapp'] })]));
});

it("company-form rejects numeric whatsapp", () => {
  const input = { ...valid, whatsapp: 123 };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['whatsapp'] })]));
});

it("company-form handles unicode blank whatsapp", () => {
  const input = { ...valid, whatsapp: " \t" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.whatsapp).toEqual("");
});

it("company-form accepts https URL site", () => {
  const input = { ...valid, site: "https://example.com/a?q=1#b" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.site).toEqual("https://example.com/a?q=1#b");
});

it("company-form accepts http URL site", () => {
  const input = { ...valid, site: "http://example.com" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.site).toEqual("http://example.com");
});

it("company-form rejects relative URL site", () => {
  const input = { ...valid, site: "/relative" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['site'] })]));
});

it("company-form rejects protocol relative URL site", () => {
  const input = { ...valid, site: "//example.com/a" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['site'] })]));
});

it("company-form rejects javascript URL site", () => {
  const input = { ...valid, site: "javascript:alert(1)" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['site'] })]));
});

it("company-form rejects data URL site", () => {
  const input = { ...valid, site: "data:image/png;base64,abc" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['site'] })]));
});

it("company-form rejects ftp URL site", () => {
  const input = { ...valid, site: "ftp://example.com" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['site'] })]));
});

it("company-form accepts empty URL site", () => {
  const input = { ...valid, site: "" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.site).toEqual("");
});

it("company-form rejects null URL site", () => {
  const input = { ...valid, site: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['site'] })]));
});

it("company-form accepts https URL logo", () => {
  const input = { ...valid, logo: "https://example.com/a?q=1#b" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.logo).toEqual("https://example.com/a?q=1#b");
});

it("company-form accepts http URL logo", () => {
  const input = { ...valid, logo: "http://example.com" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.logo).toEqual("http://example.com");
});

it("company-form rejects relative URL logo", () => {
  const input = { ...valid, logo: "/relative" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['logo'] })]));
});

it("company-form rejects protocol relative URL logo", () => {
  const input = { ...valid, logo: "//example.com/a" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['logo'] })]));
});

it("company-form rejects javascript URL logo", () => {
  const input = { ...valid, logo: "javascript:alert(1)" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['logo'] })]));
});

it("company-form rejects data URL logo", () => {
  const input = { ...valid, logo: "data:image/png;base64,abc" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['logo'] })]));
});

it("company-form rejects ftp URL logo", () => {
  const input = { ...valid, logo: "ftp://example.com" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['logo'] })]));
});

it("company-form accepts empty URL logo", () => {
  const input = { ...valid, logo: "" };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.logo).toEqual("");
});

it("company-form rejects null URL logo", () => {
  const input = { ...valid, logo: null };
  const result = companyFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['logo'] })]));
});
