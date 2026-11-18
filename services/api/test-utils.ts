import { AxiosError, type AxiosResponse } from 'axios';

export const buildAxiosError = (status: number, data: unknown): AxiosError =>
  new AxiosError(
    'failed',
    status >= 500 ? AxiosError.ERR_BAD_RESPONSE : AxiosError.ERR_BAD_REQUEST,
    undefined,
    undefined,
    { status, data } as AxiosResponse,
  );
