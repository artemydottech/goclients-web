import { it, expect, vi } from 'vitest';
import api from '..';
import { previewMerge, mergeClient } from '.';
vi.mock('..', async (original) => ({
  ...(await original<typeof import('..')>()),
  default: { post: vi.fn() },
}));
it('keeps preview and merge as distinct operations', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { target_id: 2 } });
  const body = { target_id: 2, reason: 'duplicate' };
  await previewMerge(1, body);
  expect(api.post).toHaveBeenLastCalledWith('/clients/1/merge-preview', body);
  await mergeClient({ id: 1, body });
  expect(api.post).toHaveBeenLastCalledWith('/clients/1/merge', body);
});
