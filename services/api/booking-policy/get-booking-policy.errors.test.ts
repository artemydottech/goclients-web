import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { getBookingPolicy } from '.';

afterEach(() => vi.restoreAllMocks());

it('getBookingPolicy keeps server validation details', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(getBookingPolicy(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось загрузить правила записи: operation rejected",
  });
});

it('getBookingPolicy uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(getBookingPolicy(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось загрузить правила записи",
  });
});

it('getBookingPolicy handles transport failure', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('connection lost'));
  await expect(getBookingPolicy(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось загрузить правила записи",
  });
});
