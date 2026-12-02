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

it("service-form rejects name above emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(201) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("service-form accepts name at cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(200) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("я".repeat(200));
});

it("service-form rejects name above cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(201) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("service-form rejects null name", () => {
  const input = { ...valid, name: null };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("service-form rejects numeric name", () => {
  const input = { ...valid, name: 123 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("service-form handles unicode blank name", () => {
  const input = { ...valid, name: " \t" };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("service-form accepts description at emoji limit", () => {
  const input = { ...valid, description: "😀".repeat(500) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.description).toEqual("😀".repeat(500));
});

it("service-form rejects description above emoji limit", () => {
  const input = { ...valid, description: "😀".repeat(501) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['description'] })]));
});

it("service-form accepts description at cyrillic limit", () => {
  const input = { ...valid, description: "я".repeat(500) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.description).toEqual("я".repeat(500));
});

it("service-form rejects description above cyrillic limit", () => {
  const input = { ...valid, description: "я".repeat(501) };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['description'] })]));
});

it("service-form rejects null description", () => {
  const input = { ...valid, description: null };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['description'] })]));
});

it("service-form rejects numeric description", () => {
  const input = { ...valid, description: 123 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['description'] })]));
});

it("service-form handles unicode blank description", () => {
  const input = { ...valid, description: " \t" };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.description).toEqual("");
});

it("service-form accepts one minute duration", () => {
  const input = { ...valid, duration: 1 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.duration).toEqual(1);
});

it("service-form accepts one day duration", () => {
  const input = { ...valid, duration: 1440 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.duration).toEqual(1440);
});

it("service-form rejects above one day duration", () => {
  const input = { ...valid, duration: 1441 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['duration'] })]));
});

it("service-form rejects zero duration", () => {
  const input = { ...valid, duration: 0 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['duration'] })]));
});

it("service-form rejects negative duration", () => {
  const input = { ...valid, duration: -1 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['duration'] })]));
});

it("service-form rejects fractional duration", () => {
  const input = { ...valid, duration: 1.5 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['duration'] })]));
});

it("service-form rejects string duration", () => {
  const input = { ...valid, duration: "60" };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['duration'] })]));
});

it("service-form rejects null duration", () => {
  const input = { ...valid, duration: null };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['duration'] })]));
});

it("service-form accepts free price", () => {
  const input = { ...valid, price: 0 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.price).toEqual(0);
});

it("service-form accepts one kopek price", () => {
  const input = { ...valid, price: 0.01 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.price).toEqual(0.01);
});

it("service-form rejects negative price", () => {
  const input = { ...valid, price: -0.01 };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['price'] })]));
});

it("service-form rejects string price", () => {
  const input = { ...valid, price: "100" };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['price'] })]));
});

it("service-form rejects null price", () => {
  const input = { ...valid, price: null };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['price'] })]));
});

it("service-form rejects infinite price", () => {
  const input = { ...valid, price: Number.POSITIVE_INFINITY };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['price'] })]));
});

it("service-form rejects NaN price", () => {
  const input = { ...valid, price: Number.NaN };
  const result = serviceFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['price'] })]));
});
