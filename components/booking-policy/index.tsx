'use client';
import { useId, useState } from 'react';
import {
  useBookingPolicy,
  useSaveBookingPolicy,
} from '@/services/queries/booking-policy';
import type { BookingPolicy } from '@/services/api/booking-policy';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/shared/error-text';
const fields = [
  ['min_lead_minutes', 'Минимум минут до визита', 43200],
  ['max_advance_days', 'Горизонт записи, дней (0 без ограничения)', 730],
  ['cancel_notice_minutes', 'Минимум минут для отмены', 43200],
  ['reschedule_notice_minutes', 'Минимум минут для переноса', 43200],
] as const;
const Editor = ({ policy }: { policy: BookingPolicy }) => {
  const [value, setValue] = useState(policy);
  const prefix = useId();
  const save = useSaveBookingPolicy();
  return (
    <form
      className="space-y-3 rounded-xl border p-4"
      onSubmit={(event) => {
        event.preventDefault();
        save.mutate({ id: policy.company_id, policy: value });
      }}
    >
      <h2 className="font-semibold">Правила онлайн-записи</h2>
      {fields.map(([key, label, max]) => (
        <div key={key} className="space-y-1">
          <label htmlFor={prefix + key} className="text-sm">
            {label}
          </label>
          <Input
            id={prefix + key}
            type="number"
            min={0}
            max={max}
            required
            value={value[key]}
            onChange={(event) =>
              setValue({ ...value, [key]: Number(event.target.value) })
            }
          />
        </div>
      ))}
      {save.error && <ErrorText errorMessage={save.error.message} />}
      <Button disabled={save.isPending}>Сохранить правила</Button>
    </form>
  );
};
export const BookingPolicyEditor = ({ companyId }: { companyId: number }) => {
  const q = useBookingPolicy(companyId);
  if (q.isPending) return <p>Загрузка правил…</p>;
  if (q.error) return <ErrorText errorMessage={q.error.message} />;
  return <Editor key={JSON.stringify(q.data)} policy={q.data} />;
};
