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
