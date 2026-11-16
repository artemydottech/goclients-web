'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMergeHistory, mergeClient } from '@/services/api/client-merge';
export const useMergeHistory = (id: number) =>
  useQuery({
    queryKey: ['client-merges', id],
    queryFn: ({ signal }) => getMergeHistory(id, signal),
  });
export const useMergeClient = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: mergeClient,
    meta: { successMessage: 'Клиенты объединены', hasInlineError: true },
    onSuccess: () =>
      Promise.all(
        [
          'client-merges',
          'get-clients',
          'get-client',
          'get-client-tags',
          'get-appointments',
          'get-appointment',
          'get-client-stats',
          'get-company-report',
        ].map((key) => client.invalidateQueries({ queryKey: [key] })),
      ),
  });
};
