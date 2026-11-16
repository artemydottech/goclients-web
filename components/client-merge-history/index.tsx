'use client';
import { useMergeHistory } from '@/services/queries/client-merge';
import { ErrorText } from '@/components/shared/error-text';
import { formatPhone } from '@/utils';
export const ClientMergeHistory = ({ clientId }: { clientId: number }) => {
  const q = useMergeHistory(clientId);
  if (q.isPending) return null;
  if (q.error) return <ErrorText errorMessage={q.error.message} />;
  if (!q.data.length) return null;
  return (
    <section className="space-y-3 rounded-xl border p-4">
      <h2 className="font-semibold">Объединённые дубли</h2>
      {q.data.map((e) => (
        <div key={e.id} className="space-y-1 text-sm">
          <p>
            {e.source.name} · {formatPhone(e.source.phone)}
          </p>
          {e.source.email && <p>{e.source.email}</p>}
          <p className="text-muted-foreground">
            Перенесено визитов: {e.appointments_moved}. {e.reason}
          </p>
        </div>
      ))}
    </section>
  );
};
