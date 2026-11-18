import { AxiosError } from 'axios';
import { expect, it } from 'vitest';
import { buildAxiosError } from './test-utils';

it.each([400, 401, 403, 404, 409, 422, 429])(
  'models HTTP %s as a bad request while retaining the response',
  (status) => {
    const data = { error: 'Request rejected' };
    const error = buildAxiosError(status, data);
    expect(error.code).toBe(AxiosError.ERR_BAD_REQUEST);
    expect(error.response).toMatchObject({ status, data });
  },
);

it.each([500, 502, 503, 504])(
  'models HTTP %s as a bad response while retaining the response',
  (status) => {
    const data = { error: 'Service unavailable' };
    const error = buildAxiosError(status, data);
    expect(error.code).toBe(AxiosError.ERR_BAD_RESPONSE);
    expect(error.response).toMatchObject({ status, data });
  },
);
