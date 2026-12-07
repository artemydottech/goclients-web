import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { getClientStats } from '.';

afterEach(() => vi.restoreAllMocks());

it('getClientStats keeps server validation details', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(getClientStats(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось загрузить статистику клиента: operation rejected",
  });
});

it('getClientStats uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(getClientStats(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось загрузить статистику клиента",
  });
});

it('getClientStats handles transport failure', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('connection lost'));
  await expect(getClientStats(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось загрузить статистику клиента",
  });
});
