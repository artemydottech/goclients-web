import { it, expect, vi } from 'vitest';
import api from '..';
import { getBookingPolicy, putBookingPolicy } from '.';
vi.mock('..', async (original) => ({
  ...(await original<typeof import('..')>()),
  default: { get: vi.fn(), put: vi.fn() },
}));
it('preserves cancellation and sends the complete replacement', async () => {
  const signal = new AbortController().signal;
  vi.mocked(api.get).mockResolvedValue({ data: { company_id: 7 } });
  await getBookingPolicy(7, signal);
  expect(api.get).toHaveBeenCalledWith('/companies/7/booking-policy', {
    signal,
  });
  const policy = {
    min_lead_minutes: 30,
    max_advance_days: 90,
    cancel_notice_minutes: 60,
    reschedule_notice_minutes: 60,
  };
  await putBookingPolicy({ id: 7, policy });
  expect(api.put).toHaveBeenCalledWith('/companies/7/booking-policy', policy);
});
