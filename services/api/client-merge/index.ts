import api, { handleApiError } from '..';
import type { Client } from '@/types';
export interface MergeRequest {
  target_id: number;
  reason?: string;
}
export interface MergePreview {
  source: Client;
  target: Client;
  appointments: number;
  tags_to_add: string[];
}
export interface MergeResult {
  id: number;
  source_id: number;
  target_id: number;
  appointments_moved: number;
  tags_added: number;
  replayed: boolean;
}
export interface MergeEvent extends MergeResult {
  source: Client;
  reason: string;
  merged_at: string;
}
export const previewMerge = async (
  id: number,
  body: MergeRequest,
): Promise<MergePreview> => {
  try {
    const { data } = await api.post<MergePreview>(
      `/clients/${id}/merge-preview`,
      body,
    );
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось проверить объединение');
  }
};
export const mergeClient = async ({
  id,
  body,
}: {
  id: number;
  body: MergeRequest;
}): Promise<MergeResult> => {
  try {
    const { data } = await api.post<MergeResult>(`/clients/${id}/merge`, body);
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось объединить клиентов');
  }
};
export const getMergeHistory = async (
  id: number,
  signal?: AbortSignal,
): Promise<MergeEvent[]> => {
  try {
    const { data } = await api.get<MergeEvent[]>(`/clients/${id}/merges`, {
      params: { limit: 50 },
      signal,
    });
    return data;
  } catch (error) {
    throw handleApiError(error, 'Не удалось загрузить объединения');
  }
};
