'use client';
import { usePayments } from '@/services/queries/payments';
import { formatMinor } from '@/utils/money';
import { inCompanyTimezone } from '@/utils/date';
import { PaymentForm } from './payment-form';
import { ErrorText } from '@/components/shared/error-text';
export const PaymentLedgerPanel = ({
  id,
  timezone,
  canPay,
}: {
  id: number;
  timezone: string;
  canPay: boolean;
}) => {
  const q = usePayments(id);
  if (q.isPending) return <p className="text-sm">Загрузка оплат…</p>;
  if (q.error) return <ErrorText errorMessage={q.error.message} />;
  const ledger = q.data;
  return (
    <details className="space-y-3 rounded-lg border p-3">
      <summary className="cursor-pointer text-sm font-medium">
        Оплаты · остаток {formatMinor(ledger.outstanding_minor)}
      </summary>
      <p className="text-sm">
        Оплачено {formatMinor(ledger.paid_minor)}, возвращено{' '}
        {formatMinor(ledger.refunded_minor)}
      </p>
      {canPay && ledger.outstanding_minor > 0 && (
        <PaymentForm id={id} maximum={ledger.outstanding_minor} />
      )}
      <ol className="max-h-72 space-y-3 overflow-y-auto">
        {ledger.entries.map((entry) => (
          <li key={entry.id} className="space-y-1 border-t pt-2 text-sm">
            <p>
              {entry.kind === 'payment' ? 'Оплата' : 'Возврат'}{' '}
              {formatMinor(entry.amount_minor)}
            </p>
            <p className="text-xs text-muted-foreground">
              {inCompanyTimezone(entry.created_at, timezone).format(
                'D MMM YYYY, HH:mm',
              )}{' '}
              ·{' '}
              {entry.method === 'cash'
                ? 'Наличные'
                : entry.method === 'card'
                  ? 'Карта'
                  : 'Перевод'}
            </p>
            {entry.comment && <p>{entry.comment}</p>}
            {entry.kind === 'payment' && entry.refundable_minor > 0 && (
              <PaymentForm
                id={entry.id}
                maximum={entry.refundable_minor}
                refund
              />
            )}
          </li>
        ))}
      </ol>
      {ledger.entry_count > ledger.entries.length && (
        <p className="text-xs text-muted-foreground">
          Показаны последние 50 операций
        </p>
      )}
    </details>
  );
};
