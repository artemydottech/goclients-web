'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getReminderState,
  getReminderAttempts,
  retryReminder,
} from '@/services/api/reminder-state';
export const useReminderState = (id: number) =>
  useQuery({
    queryKey: ['get-reminder', id],
    queryFn: ({ signal }) => getReminderState(id, signal),
    refetchInterval: 30000,
  });
export const useReminderAttempts = (id: number) =>
  useQuery({
    queryKey: ['reminder-attempts', id],
    queryFn: ({ signal }) => getReminderAttempts(id, signal),
    refetchInterval: 30000,
  });
export const useRetryReminder = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: retryReminder,
    meta: {
      successMessage: 'Напоминание возвращено в очередь',
      hasInlineError: true,
    },
    onSuccess: () =>
      Promise.all(
        ['get-reminder', 'reminder-attempts'].map((key) =>
          client.invalidateQueries({ queryKey: [key] }),
        ),
      ),
  });
};
