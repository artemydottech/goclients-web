'use client';
import { useState, useId } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ErrorText } from '@/components/shared/error-text';
import { useGetClients } from '@/services/queries/clients';
import { useMergeClient } from '@/services/queries/client-merge';
import { previewMerge, type MergePreview } from '@/services/api/client-merge';
export const MergeClientDialog = ({
  companyId,
  clientId,
}: {
  companyId: number;
  clientId: number;
}) => {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState(0);
  const [reason, setReason] = useState('');
  const [preview, setPreview] = useState<MergePreview | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const fieldId = useId();
  const clients = useGetClients(companyId);
  const mutation = useMergeClient();
  const router = useRouter();
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        setPreview(null);
        setError('');
        mutation.reset();
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Объединить дубль</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Объединение клиентов</DialogTitle>
          <DialogDescription>
            Исходный клиент будет удалён, его визиты и теги перейдут выбранному
            клиенту. Контакты исходного сохранятся в истории.
          </DialogDescription>
        </DialogHeader>
        <label htmlFor={fieldId}>Сохранить клиента</label>
        <select
          id={fieldId}
          value={target}
          onChange={(event) => {
            setTarget(Number(event.target.value));
            setPreview(null);
          }}
          className="h-9 rounded-md border bg-background px-3"
        >
          <option value={0}>Выберите клиента</option>
          {clients.data
            ?.filter((c) => c.id !== clientId)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.phone}
              </option>
            ))}
        </select>
        <Input
          aria-label="Причина объединения"
          maxLength={500}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="Причина объединения"
        />
        {clients.error && <ErrorText errorMessage={clients.error.message} />}
        {error && <ErrorText errorMessage={error} />}{' '}
        {mutation.error && <ErrorText errorMessage={mutation.error.message} />}
        {preview ? (
          <>
            <p className="text-sm">
              {preview.source.name} → {preview.target.name}. Визитов:{' '}
              {preview.appointments}, новых тегов: {preview.tags_to_add.length}.
            </p>
            <Button
              variant="destructive"
              disabled={mutation.isPending}
              onClick={() =>
                mutation.mutate(
                  { id: clientId, body: { target_id: target, reason } },
                  {
                    onSuccess: () => {
                      setOpen(false);
                      router.push(`/dashboard/${companyId}/clients/${target}`);
                    },
                  },
                )
              }
            >
              Подтвердить объединение
            </Button>
          </>
        ) : (
          <Button
            disabled={!target || busy}
            onClick={async () => {
              setBusy(true);
              setError('');
              try {
                setPreview(
                  await previewMerge(clientId, { target_id: target, reason }),
                );
              } catch (e) {
                setError(
                  e instanceof Error
                    ? e.message
                    : 'Не удалось проверить объединение',
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            Проверить объединение
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};
