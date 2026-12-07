import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { savePayment } from '.';

afterEach(() => vi.restoreAllMocks());

it('savePayment keeps server validation details', async () => {
  vi.spyOn(api, 'post').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(savePayment({ id: 7, body: { amount_minor: 100, method: 'cash' }, key: 'stable' })).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось сохранить оплату или возврат: operation rejected",
  });
});

it('savePayment uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'post').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(savePayment({ id: 7, body: { amount_minor: 100, method: 'cash' }, key: 'stable' })).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось сохранить оплату или возврат",
  });
});

it('savePayment handles transport failure', async () => {
  vi.spyOn(api, 'post').mockRejectedValue(new Error('connection lost'));
  await expect(savePayment({ id: 7, body: { amount_minor: 100, method: 'cash' }, key: 'stable' })).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось сохранить оплату или возврат",
  });
});
