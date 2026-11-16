'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getBookingPolicy,
  putBookingPolicy,
} from '@/services/api/booking-policy';
export const useBookingPolicy = (id: number) =>
  useQuery({
    queryKey: ['booking-policy', id],
    queryFn: ({ signal }) => getBookingPolicy(id, signal),
  });
export const useSaveBookingPolicy = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: putBookingPolicy,
    meta: { successMessage: 'Правила записи сохранены', hasInlineError: true },
    onSuccess: () =>
      Promise.all(
        ['booking-policy', 'get-slots', 'get-availability'].map((key) =>
          client.invalidateQueries({ queryKey: [key] }),
        ),
      ),
  });
};
