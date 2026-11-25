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

it("employee-form rejects name above emoji limit", () => {
  const input = { ...valid, name: "😀".repeat(201) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("employee-form accepts name at cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(200) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.name).toEqual("я".repeat(200));
});

it("employee-form rejects name above cyrillic limit", () => {
  const input = { ...valid, name: "я".repeat(201) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("employee-form rejects null name", () => {
  const input = { ...valid, name: null };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("employee-form rejects numeric name", () => {
  const input = { ...valid, name: 123 };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("employee-form handles unicode blank name", () => {
  const input = { ...valid, name: " \t" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['name'] })]));
});

it("employee-form accepts surname at emoji limit", () => {
  const input = { ...valid, surname: "😀".repeat(200) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.surname).toEqual("😀".repeat(200));
});

it("employee-form rejects surname above emoji limit", () => {
  const input = { ...valid, surname: "😀".repeat(201) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['surname'] })]));
});

it("employee-form accepts surname at cyrillic limit", () => {
  const input = { ...valid, surname: "я".repeat(200) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.surname).toEqual("я".repeat(200));
});

it("employee-form rejects surname above cyrillic limit", () => {
  const input = { ...valid, surname: "я".repeat(201) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['surname'] })]));
});

it("employee-form rejects null surname", () => {
  const input = { ...valid, surname: null };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['surname'] })]));
});

it("employee-form rejects numeric surname", () => {
  const input = { ...valid, surname: 123 };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['surname'] })]));
});

it("employee-form handles unicode blank surname", () => {
  const input = { ...valid, surname: " \t" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['surname'] })]));
});

it("employee-form accepts position at emoji limit", () => {
  const input = { ...valid, position: "😀".repeat(500) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.position).toEqual("😀".repeat(500));
});

it("employee-form rejects position above emoji limit", () => {
  const input = { ...valid, position: "😀".repeat(501) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['position'] })]));
});

it("employee-form accepts position at cyrillic limit", () => {
  const input = { ...valid, position: "я".repeat(500) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.position).toEqual("я".repeat(500));
});

it("employee-form rejects position above cyrillic limit", () => {
  const input = { ...valid, position: "я".repeat(501) };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['position'] })]));
});

it("employee-form rejects null position", () => {
  const input = { ...valid, position: null };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['position'] })]));
});

it("employee-form rejects numeric position", () => {
  const input = { ...valid, position: 123 };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['position'] })]));
});

it("employee-form handles unicode blank position", () => {
  const input = { ...valid, position: " \t" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.position).toEqual("");
});

it("employee-form accepts https URL avatar", () => {
  const input = { ...valid, avatar: "https://example.com/a?q=1#b" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.avatar).toEqual("https://example.com/a?q=1#b");
});

it("employee-form accepts http URL avatar", () => {
  const input = { ...valid, avatar: "http://example.com" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.avatar).toEqual("http://example.com");
});

it("employee-form rejects relative URL avatar", () => {
  const input = { ...valid, avatar: "/relative" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['avatar'] })]));
});

it("employee-form rejects protocol relative URL avatar", () => {
  const input = { ...valid, avatar: "//example.com/a" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['avatar'] })]));
});

it("employee-form rejects javascript URL avatar", () => {
  const input = { ...valid, avatar: "javascript:alert(1)" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['avatar'] })]));
});

it("employee-form rejects data URL avatar", () => {
  const input = { ...valid, avatar: "data:image/png;base64,abc" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['avatar'] })]));
});

it("employee-form rejects ftp URL avatar", () => {
  const input = { ...valid, avatar: "ftp://example.com" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['avatar'] })]));
});

it("employee-form accepts empty URL avatar", () => {
  const input = { ...valid, avatar: "" };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(true);
  if (!result.success) throw result.error;
  expect(result.data.avatar).toEqual("");
});

it("employee-form rejects null URL avatar", () => {
  const input = { ...valid, avatar: null };
  const result = employeeFormSchema.safeParse(input);
  expect(result.success).toBe(false);
  if (result.success) throw new Error('Invalid input accepted');
  expect(result.error.issues).toEqual(expect.arrayContaining([expect.objectContaining({ path: ['avatar'] })]));
});
