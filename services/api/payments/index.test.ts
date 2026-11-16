import { it, expect, vi } from 'vitest';
import api from '..';
import { savePayment } from '.';
vi.mock('..', async (original) => ({
  ...(await original<typeof import('..')>()),
  default: { post: vi.fn() },
}));
it('separates refund routes and sends retry keys in headers', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 1 } });
  const body = { amount_minor: 1234 };
  await savePayment({ id: 7, body, key: 'retry', refund: true });
  expect(api.post).toHaveBeenCalledWith('/payments/7/refund', body, {
    headers: { 'Idempotency-Key': 'retry' },
  });
});
