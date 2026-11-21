import { expect, it } from 'vitest';
import { bookingContactsFormSchema } from './booking-contacts-form.validation';

const valid = {"name": "Anna", "phone": "79001234567", "comment": ""};

it("booking-contacts-form accepts name at emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(200) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("😀".repeat(200));
});

it("booking-contacts-form rejects name above emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(201) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("booking-contacts-form accepts name at cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(200) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("я".repeat(200));
});

it("booking-contacts-form rejects name above cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(201) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("booking-contacts-form rejects null name", () => {
  const input = { ...valid, name: null };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("booking-contacts-form rejects numeric name", () => {
  const input = { ...valid, name: 123 };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("booking-contacts-form handles unicode blank name", () => {
  const input = { ...valid, name: " \t" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("booking-contacts-form accepts comment at emoji limit", () => {
  const input = { ...valid, comment: "😀".repeat(1000) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("😀".repeat(1000));
});

it("booking-contacts-form rejects comment above emoji limit", () => {
  const input = { ...valid, comment: "😀".repeat(1001) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("booking-contacts-form accepts comment at cyrillic limit", () => {
  const input = { ...valid, comment: "я".repeat(1000) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("я".repeat(1000));
});

it("booking-contacts-form rejects comment above cyrillic limit", () => {
  const input = { ...valid, comment: "я".repeat(1001) };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("booking-contacts-form rejects null comment", () => {
  const input = { ...valid, comment: null };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("booking-contacts-form rejects numeric comment", () => {
  const input = { ...valid, comment: 123 };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("booking-contacts-form handles unicode blank comment", () => {
  const input = { ...valid, comment: " \t" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("");
});

it("booking-contacts-form accepts ten digit phone", () => {
  const input = { ...valid, phone: "1234567890" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.phone).toEqual("1234567890");
});

it("booking-contacts-form accepts fifteen digit phone", () => {
  const input = { ...valid, phone: "123456789012345" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.phone).toEqual("123456789012345");
});

it("booking-contacts-form rejects nine digit phone", () => {
  const input = { ...valid, phone: "123456789" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("booking-contacts-form rejects sixteen digit phone", () => {
  const input = { ...valid, phone: "1234567890123456" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("booking-contacts-form rejects fullwidth phone digits", () => {
  const input = { ...valid, phone: "１２３４５６７８９０" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("booking-contacts-form rejects arabic indic phone digits", () => {
  const input = { ...valid, phone: "١٢٣٤٥٦٧٨٩٠" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("booking-contacts-form accepts formatted phone", () => {
  const input = { ...valid, phone: "+7 (900) 123-45-67" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.phone).toEqual("+7 (900) 123-45-67");
});

it("booking-contacts-form rejects null phone", () => {
  const input = { ...valid, phone: null };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("booking-contacts-form rejects numeric phone", () => {
  const input = { ...valid, phone: 79001234567 };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});

it("booking-contacts-form rejects empty phone", () => {
  const input = { ...valid, phone: "" };
  const result = bookingContactsFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['phone'] })]));
});
