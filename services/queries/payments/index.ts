'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getPaymentLedger, savePayment } from '@/services/api/payments';
export const usePayments = (id: number) =>
  useQuery({
    queryKey: ['payments', id],
    queryFn: ({ signal }) => getPaymentLedger(id, signal),
  });
export const useSavePayment = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: savePayment,
    meta: { successMessage: 'Операция сохранена', hasInlineError: true },
    onSuccess: () => client.invalidateQueries({ queryKey: ['payments'] }),
  });
};
