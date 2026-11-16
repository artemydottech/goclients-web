'use client';
import { useRef, useState, useId } from 'react';
import { useSavePayment } from '@/services/queries/payments';
import { createRequestKey } from '@/lib/request-key';
import { parseAmountMinor, formatMinor } from '@/utils/money';
import type { PaymentEntry } from '@/services/api/payments';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ErrorText } from '@/components/shared/error-text';
export const PaymentForm = ({
  id,
  maximum,
  refund = false,
}: {
  id: number;
  maximum: number;
  refund?: boolean;
}) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentEntry['method']>('cash');
  const [comment, setComment] = useState('');
  const keys = useRef(createRequestKey());
  const mutation = useSavePayment();
  const inputId = useId();
  const minor = parseAmountMinor(amount);
  return (
    <form
      className="space-y-2 rounded-lg border p-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!minor || minor > maximum) return;
        const body = {
          amount_minor: minor,
          comment,
          ...(!refund ? { method } : {}),
        };
        mutation.mutate(
          { id, refund, body, key: keys.current.forPayload(body) },
          {
            onSuccess: () => {
              keys.current.reset();
              setAmount('');
              setComment('');
            },
          },
        );
      }}
    >
      <label htmlFor={inputId} className="text-sm">
        {refund ? 'Возврат' : 'Оплата'}, до {formatMinor(maximum)}
      </label>
      <Input
        id={inputId}
        inputMode="decimal"
        maxLength={20}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        placeholder="0,00"
      />
      {!refund && (
        <select
          aria-label="Способ оплаты"
          value={method}
          onChange={(event) =>
            setMethod(event.target.value as PaymentEntry['method'])
          }
          className="h-9 rounded-md border bg-background px-3"
        >
          <option value="cash">Наличные</option>
          <option value="card">Карта</option>
          <option value="transfer">Перевод</option>
        </select>
      )}
      <Input
        aria-label="Комментарий к операции"
        value={comment}
        maxLength={500}
        onChange={(event) => setComment(event.target.value)}
        placeholder="Комментарий"
      />
      {mutation.error && <ErrorText errorMessage={mutation.error.message} />}
      <Button
        type="submit"
        size="sm"
        disabled={mutation.isPending || !minor || minor > maximum}
      >
        {refund ? 'Вернуть сумму' : 'Принять оплату'}
      </Button>
    </form>
  );
};
