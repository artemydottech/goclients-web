import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { getCompany } from '.';

afterEach(() => vi.restoreAllMocks());

it('getCompany keeps server validation details', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(getCompany(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось загрузить компанию: operation rejected",
  });
});

it('getCompany uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(getCompany(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось загрузить компанию",
  });
});

it('getCompany handles transport failure', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('connection lost'));
  await expect(getCompany(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось загрузить компанию",
  });
});
