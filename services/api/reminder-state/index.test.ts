import { it, expect, vi } from 'vitest';
import api from '..';
import { getReminderAttempts, retryReminder } from '.';
vi.mock('..', async (original) => ({
  ...(await original<typeof import('..')>()),
  default: { get: vi.fn(), post: vi.fn() },
}));
it('bounds reminder history and uses the explicit queue route', async () => {
  const signal = new AbortController().signal;
  vi.mocked(api.get).mockResolvedValue({ data: [] });
  await getReminderAttempts(7, signal);
  expect(api.get).toHaveBeenCalledWith('/appointments/7/reminder/attempts', {
    params: { limit: 10 },
    signal,
  });
  await retryReminder(7);
  expect(api.post).toHaveBeenCalledWith('/appointments/7/reminder/retry');
});
