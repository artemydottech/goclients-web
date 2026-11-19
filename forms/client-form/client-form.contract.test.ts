import { expect, it } from 'vitest';
import { clientFormSchema } from './client-form.validation';

const valid = {"name": "Anna", "phone": "79001234567", "email": "", "comment": ""};

it("client-form accepts name at emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(200) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("😀".repeat(200));
});

it("client-form rejects name above emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(201) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("client-form accepts name at cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(200) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("я".repeat(200));
});

it("client-form rejects name above cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(201) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("client-form rejects null name", () => {
  const input = { ...valid, name: null };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("client-form rejects numeric name", () => {
  const input = { ...valid, name: 123 };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("client-form handles unicode blank name", () => {
  const input = { ...valid, name: " \t" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("client-form accepts comment at emoji limit", () => {
  const input = { ...valid, comment: "😀".repeat(1000) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("😀".repeat(1000));
});

it("client-form rejects comment above emoji limit", () => {
  const input = { ...valid, comment: "😀".repeat(1001) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("client-form accepts comment at cyrillic limit", () => {
  const input = { ...valid, comment: "я".repeat(1000) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("я".repeat(1000));
});

it("client-form rejects comment above cyrillic limit", () => {
  const input = { ...valid, comment: "я".repeat(1001) };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("client-form rejects null comment", () => {
  const input = { ...valid, comment: null };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("client-form rejects numeric comment", () => {
  const input = { ...valid, comment: 123 };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("client-form handles unicode blank comment", () => {
  const input = { ...valid, comment: " \t" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("");
});

it("client-form accepts ten digit phone", () => {
  const input = { ...valid, phone: "1234567890" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.phone).toEqual("1234567890");
});

it("client-form accepts fifteen digit phone", () => {
  const input = { ...valid, phone: "123456789012345" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.phone).toEqual("123456789012345");
});

it("client-form rejects nine digit phone", () => {
  const input = { ...valid, phone: "123456789" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form rejects sixteen digit phone", () => {
  const input = { ...valid, phone: "1234567890123456" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form rejects fullwidth phone digits", () => {
  const input = { ...valid, phone: "１２３４５６７８９０" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form rejects arabic indic phone digits", () => {
  const input = { ...valid, phone: "١٢٣٤٥٦٧٨٩٠" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form accepts formatted phone", () => {
  const input = { ...valid, phone: "+7 (900) 123-45-67" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.phone).toEqual("+7 (900) 123-45-67");
});

it("client-form rejects null phone", () => {
  const input = { ...valid, phone: null };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form rejects numeric phone", () => {
  const input = { ...valid, phone: 79001234567 };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form rejects empty phone", () => {
  const input = { ...valid, phone: "" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("client-form rejects display name email", () => {
  const input = { ...valid, email: "Anna <a@example.com>" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['email'] })]));
});

it("client-form rejects incomplete email", () => {
  const input = { ...valid, email: "a@" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['email'] })]));
});

it("client-form rejects multiple emails", () => {
  const input = { ...valid, email: "a@example.com,b@example.com" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['email'] })]));
});

it("client-form trims plus alias email", () => {
  const input = { ...valid, email: " a+booking@example.com " };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.email).toEqual("a+booking@example.com");
});

it("client-form accepts absent optional email", () => {
  const input = { ...valid, email: "" };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.email).toEqual("");
});

it("client-form rejects null email", () => {
  const input = { ...valid, email: null };
  const result = clientFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['email'] })]));
});
