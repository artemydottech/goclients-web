import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { getReminderAttempts } from '.';

afterEach(() => vi.restoreAllMocks());

it('getReminderAttempts keeps server validation details', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(getReminderAttempts(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось загрузить попытки отправки: operation rejected",
  });
});

it('getReminderAttempts uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(getReminderAttempts(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось загрузить попытки отправки",
  });
});

it('getReminderAttempts handles transport failure', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('connection lost'));
  await expect(getReminderAttempts(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось загрузить попытки отправки",
  });
});
