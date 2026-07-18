import { apiClient } from '@/lib/apiClient';
import { ApiResponse, PaginatedReports, Report } from '@/types';

export interface CreateReportPayload {
  name: string;
  email: string;
  targetRole: string;
  targetCompany: string;
  experience: string;
  skills: string[];
  interviewType: string;
  resume: File;
}

export const reportService = {
  create: (payload: CreateReportPayload, onProgress?: (pct: number) => void) => {
    const form = new FormData();
    form.append('name', payload.name);
    form.append('email', payload.email);
    form.append('targetRole', payload.targetRole);
    form.append('targetCompany', payload.targetCompany);
    form.append('experience', payload.experience);
    form.append('skills', payload.skills.join(','));
    form.append('interviewType', payload.interviewType);
    form.append('resume', payload.resume);

    return apiClient
      .post<ApiResponse<{ report: Report }>>('/reports', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (evt) => {
          if (onProgress && evt.total) onProgress(Math.round((evt.loaded * 100) / evt.total));
        },
      })
      .then((r) => r.data);
  },

  list: (page = 1, limit = 10, status?: string) =>
    apiClient
      .get<ApiResponse<PaginatedReports>>('/reports', { params: { page, limit, status } })
      .then((r) => r.data),

  getById: (id: string) => apiClient.get<ApiResponse<{ report: Report }>>(`/reports/${id}`).then((r) => r.data),

  toggleFavorite: (id: string) =>
    apiClient.patch<ApiResponse<{ report: Report }>>(`/reports/${id}/favorite`).then((r) => r.data),

  remove: (id: string) => apiClient.delete(`/reports/${id}`).then((r) => r.data),
};
