import { expect, it } from 'vitest';
import { appointmentFormSchema } from './appointment-form.validation';

const valid = {"client_id": 1, "employee_id": 1, "service_id": 1, "date": "2030-01-01", "starts_at": "2030-01-01T10:00:00Z", "comment": "", "isConfirmed": false};

it("appointment-form accepts comment at emoji limit", () => {
  const input = { ...valid, comment: "😀".repeat(1000) };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("😀".repeat(1000));
});

it("appointment-form rejects comment above emoji limit", () => {
  const input = { ...valid, comment: "😀".repeat(1001) };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("appointment-form accepts comment at cyrillic limit", () => {
  const input = { ...valid, comment: "я".repeat(1000) };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("я".repeat(1000));
});

it("appointment-form rejects comment above cyrillic limit", () => {
  const input = { ...valid, comment: "я".repeat(1001) };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("appointment-form rejects null comment", () => {
  const input = { ...valid, comment: null };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("appointment-form rejects numeric comment", () => {
  const input = { ...valid, comment: 123 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['comment'] })]));
});

it("appointment-form handles unicode blank comment", () => {
  const input = { ...valid, comment: " \t" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.comment).toEqual("");
});

it("appointment-form rejects zero client_id", () => {
  const input = { ...valid, client_id: 0 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['client_id'] })]));
});

it("appointment-form rejects negative client_id", () => {
  const input = { ...valid, client_id: -1 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['client_id'] })]));
});

it("appointment-form rejects fractional client_id", () => {
  const input = { ...valid, client_id: 1.5 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['client_id'] })]));
});

it("appointment-form rejects string client_id", () => {
  const input = { ...valid, client_id: "1" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['client_id'] })]));
});

it("appointment-form rejects null client_id", () => {
  const input = { ...valid, client_id: null };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['client_id'] })]));
});

it("appointment-form rejects zero employee_id", () => {
  const input = { ...valid, employee_id: 0 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['employee_id'] })]));
});

it("appointment-form rejects negative employee_id", () => {
  const input = { ...valid, employee_id: -1 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['employee_id'] })]));
});

it("appointment-form rejects fractional employee_id", () => {
  const input = { ...valid, employee_id: 1.5 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['employee_id'] })]));
});

it("appointment-form rejects string employee_id", () => {
  const input = { ...valid, employee_id: "1" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['employee_id'] })]));
});

it("appointment-form rejects null employee_id", () => {
  const input = { ...valid, employee_id: null };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['employee_id'] })]));
});

it("appointment-form rejects zero service_id", () => {
  const input = { ...valid, service_id: 0 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['service_id'] })]));
});

it("appointment-form rejects negative service_id", () => {
  const input = { ...valid, service_id: -1 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['service_id'] })]));
});

it("appointment-form rejects fractional service_id", () => {
  const input = { ...valid, service_id: 1.5 };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['service_id'] })]));
});

it("appointment-form rejects string service_id", () => {
  const input = { ...valid, service_id: "1" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['service_id'] })]));
});

it("appointment-form rejects null service_id", () => {
  const input = { ...valid, service_id: null };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['service_id'] })]));
});

it("appointment-form rejects impossible booking date", () => {
  const input = { ...valid, date: "2027-02-29" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['date'] })]));
});

it("appointment-form requires time offset", () => {
  const input = { ...valid, starts_at: "2030-01-01T10:00:00" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['starts_at'] })]));
});

it("appointment-form rejects string confirmation", () => {
  const input = { ...valid, isConfirmed: "true" };
  const result = appointmentFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['isConfirmed'] })]));
});
