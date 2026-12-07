import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { updateAppointmentComment } from '.';

afterEach(() => vi.restoreAllMocks());

it('updateAppointmentComment keeps server validation details', async () => {
  vi.spyOn(api, 'put').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(updateAppointmentComment({ id: 7, comment: 'retained' })).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось сохранить комментарий: operation rejected",
  });
});

it('updateAppointmentComment uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'put').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(updateAppointmentComment({ id: 7, comment: 'retained' })).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось сохранить комментарий",
  });
});

it('updateAppointmentComment handles transport failure', async () => {
  vi.spyOn(api, 'put').mockRejectedValue(new Error('connection lost'));
  await expect(updateAppointmentComment({ id: 7, comment: 'retained' })).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось сохранить комментарий",
  });
});
