import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { retryReminder } from '.';

afterEach(() => vi.restoreAllMocks());

it('retryReminder keeps server validation details', async () => {
  vi.spyOn(api, 'post').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(retryReminder(7)).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось вернуть напоминание в очередь: operation rejected",
  });
});
