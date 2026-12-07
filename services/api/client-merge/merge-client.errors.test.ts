import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { mergeClient } from '.';

afterEach(() => vi.restoreAllMocks());

it('mergeClient keeps server validation details', async () => {
  vi.spyOn(api, 'post').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(mergeClient({ id: 7, body: { target_id: 8 } })).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось объединить клиентов: operation rejected",
  });
});
