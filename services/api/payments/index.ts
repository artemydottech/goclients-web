import api, { handleApiError } from '..';
export interface PaymentEntry {
  id: number;
  appointment_id: number;
  kind: 'payment' | 'refund';
  amount_minor: number;
  method: 'cash' | 'card' | 'transfer';
  comment: string;
  refund_of: number;
  refundable_minor: number;
  created_at: string;
}
export interface PaymentLedger {
  appointment_id: number;
  currency: string;
  total_minor: number;
  paid_minor: number;
  refunded_minor: number;
  outstanding_minor: number;
  entry_count: number;
  entries: PaymentEntry[];
}
export interface PaymentInput {
  amount_minor: number;
  method?: PaymentEntry['method'];
  comment?: string;
}
export const getPaymentLedger = async (
  id: number,
  signal?: AbortSignal,
): Promise<PaymentLedger> => {
  try {
    const { data } = await api.get<PaymentLedger>(
      `/appointments/${id}/payments`,
      { params: { limit: 50 }, signal },
    );
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось загрузить оплаты');
  }
};
export const savePayment = async ({
  id,
  body,
  key,
  refund = false,
}: {
  id: number;
  body: PaymentInput;
  key: string;
  refund?: boolean;
}): Promise<PaymentEntry> => {
  try {
    const { data } = await api.post<PaymentEntry>(
      refund ? `/payments/${id}/refund` : `/appointments/${id}/payments`,
      body,
      { headers: { 'Idempotency-Key': key } },
    );
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось сохранить оплату или возврат');
  }
};
