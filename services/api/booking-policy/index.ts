import api, { handleApiError } from '..';
export interface BookingPolicy {
  company_id: number;
  min_lead_minutes: number;
  max_advance_days: number;
  cancel_notice_minutes: number;
  reschedule_notice_minutes: number;
}
export const getBookingPolicy = async (
  id: number,
  signal?: AbortSignal,
): Promise<BookingPolicy> => {
  try {
    const { data } = await api.get<BookingPolicy>(
      `/companies/${id}/booking-policy`,
      { signal },
    );
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось загрузить правила записи');
  }
};
export const putBookingPolicy = async ({
  id,
  policy,
}: {
  id: number;
  policy: Omit<BookingPolicy, 'company_id'>;
}): Promise<void> => {
  try {
    await api.put(`/companies/${id}/booking-policy`, policy);
  } catch (error) {
    throw handleApiError(error, 'Не удалось сохранить правила записи');
  }
};
