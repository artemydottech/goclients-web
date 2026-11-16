import api, { handleApiError } from '..';
export interface ReminderState {
  appointment_id: number;
  starts_at: string;
  status: string;
  reminded_at: string | null;
  last_attempt_at: string | null;
  delivered: number;
  failed: number;
  can_retry: boolean;
}
export interface ReminderAttempt {
  id: number;
  appointment_id: number;
  starts_at: string;
  attempted_at: string;
  delivered: boolean;
}
export const getReminderState = async (
  id: number,
  signal?: AbortSignal,
): Promise<ReminderState> => {
  try {
    const { data } = await api.get<ReminderState>(
      `/appointments/${id}/reminder`,
      { signal },
    );
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось загрузить напоминание');
  }
};
export const getReminderAttempts = async (
  id: number,
  signal?: AbortSignal,
): Promise<ReminderAttempt[]> => {
  try {
    const { data } = await api.get<ReminderAttempt[]>(
      `/appointments/${id}/reminder/attempts`,
      { params: { limit: 10 }, signal },
    );
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось загрузить попытки отправки');
  }
};
export const retryReminder = async (id: number): Promise<void> => {
  try {
    await api.post(`/appointments/${id}/reminder/retry`);
  } catch (error) {
    throw handleApiError(error, 'Не удалось вернуть напоминание в очередь');
  }
};
