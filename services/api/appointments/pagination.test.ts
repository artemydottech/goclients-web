import { afterEach, expect, it, vi } from 'vitest';
import api from '@/services/api';
import { getAppointments } from '.';
import type { GetAppointmentsParams } from './appointments.types';

afterEach(() => vi.restoreAllMocks());

it('preserves appointment paging together with employee and time filters', async () => {
  const params: GetAppointmentsParams = {
    employee_id: 7,
    from: '2030-01-01T00:00:00Z',
    to: '2030-01-02T00:00:00Z',
    limit: 20,
    offset: 40,
  };
  const signal = new AbortController().signal;
  const request = vi.spyOn(api, 'get').mockResolvedValue({ data: [] });

  await expect(getAppointments(params, signal)).resolves.toEqual([]);
  expect(request).toHaveBeenCalledWith('/appointments', { params, signal });
});

it('preserves offset-only pagination and an explicit unlimited limit', async () => {
  const params: GetAppointmentsParams = { client_id: 7, limit: 0, offset: 1 };
  const request = vi.spyOn(api, 'get').mockResolvedValue({ data: [] });

  await expect(getAppointments(params)).resolves.toEqual([]);
  expect(request).toHaveBeenCalledWith('/appointments', {
    params,
    signal: undefined,
  });
});
