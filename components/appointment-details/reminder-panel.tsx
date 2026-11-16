'use client';
import {
  useReminderState,
  useReminderAttempts,
  useRetryReminder,
} from '@/services/queries/reminder-state';
import { inCompanyTimezone } from '@/utils/date';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/shared/error-text';
export const ReminderPanel = ({
  id,
  timezone,
}: {
  id: number;
  timezone: string;
}) => {
  const state = useReminderState(id);
  const attempts = useReminderAttempts(id);
  const retry = useRetryReminder();
  if (state.isPending) return <p className="text-sm">Загрузка напоминания…</p>;
  if (state.error) return <ErrorText errorMessage={state.error.message} />;
  return (
    <details className="space-y-3 rounded-lg border p-3">
      <summary className="cursor-pointer text-sm font-medium">
        Напоминание · {state.data.reminded_at ? 'Обработано' : 'В очереди'}
      </summary>
      <p className="text-sm">
        Успешных попыток: {state.data.delivered}, ошибок: {state.data.failed}
      </p>
      <Button
        size="sm"
        variant="outline"
        disabled={!state.data.can_retry || retry.isPending}
        onClick={() => retry.mutate(id)}
      >
        Вернуть в очередь
      </Button>
      <p className="text-xs text-muted-foreground">
        Повторная отправка произойдёт при обработке очереди.
      </p>
      {retry.error && <ErrorText errorMessage={retry.error.message} />}{' '}
      {attempts.error && <ErrorText errorMessage={attempts.error.message} />}
      <ol className="max-h-40 space-y-2 overflow-y-auto text-xs">
        {attempts.data?.map((a) => (
          <li key={a.id}>
            {inCompanyTimezone(a.attempted_at, timezone).format(
              'D MMM YYYY, HH:mm',
            )}{' '}
            · {a.delivered ? 'Успешно' : 'Ошибка отправки'}
          </li>
        ))}
      </ol>
    </details>
  );
};
