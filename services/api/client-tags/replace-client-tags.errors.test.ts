import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { buildAxiosError } from '@/services/api/test-utils';
import { replaceClientTags } from '.';

afterEach(() => vi.restoreAllMocks());

it('replaceClientTags keeps server validation details', async () => {
  vi.spyOn(api, 'put').mockRejectedValue(buildAxiosError(400, { error: '  operation rejected  ' }));
  await expect(replaceClientTags({ id: 7, tags: ['vip'] })).rejects.toMatchObject({
    name: 'ApiError',
    status: 400,
    message: "Не удалось сохранить теги: operation rejected",
  });
});

it('replaceClientTags uses neutral fallback for unavailable service', async () => {
  vi.spyOn(api, 'put').mockRejectedValue(buildAxiosError(503, { error: '' }));
  await expect(replaceClientTags({ id: 7, tags: ['vip'] })).rejects.toMatchObject({
    name: 'ApiError',
    status: 503,
    message: "Не удалось сохранить теги",
  });
});

it('replaceClientTags handles transport failure', async () => {
  vi.spyOn(api, 'put').mockRejectedValue(new Error('connection lost'));
  await expect(replaceClientTags({ id: 7, tags: ['vip'] })).rejects.toMatchObject({
    name: 'ApiError',
    status: null,
    message: "Не удалось сохранить теги",
  });
});
