import { apiClient } from '../client';

export const submissionService = {
    getAllSubmissions: async (params?: { status?: string; teamId?: string; type?: string }) => {
        const response = await apiClient.get('/submissions', { params });
        return response.data.data;
    },

    getSubmissionById: async (submissionId: string) => {
        const response = await apiClient.get(`/submissions/${submissionId}`);
        return response.data.data;
    },

    createSubmission: async (formData: FormData) => {
        const response = await apiClient.post('/submissions', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.data;
    },

    updateStatus: async (submissionId: string, status: string) => {
        const response = await apiClient.put(`/submissions/${submissionId}/status`, { status });
        return response.data.data;
    },

    addComment: async (submissionId: string, content: string, type: string) => {
        const response = await apiClient.post(`/submissions/${submissionId}/comments`, { content, type });
        return response.data.data;
    },

    scoreSubmission: async (submissionId: string, score: number) => {
        const response = await apiClient.put(`/submissions/${submissionId}/score`, { score });
        return response.data.data;
    }
};
