import { apiClient } from '../client';

export const announcementService = {
    getAllAnnouncements: async (params?: { status?: string; audience?: string }) => {
        const response = await apiClient.get('/announcements', { params });
        return response.data.data;
    },

    createAnnouncement: async (data: any) => {
        const response = await apiClient.post('/announcements', data);
        return response.data.data;
    },

    updateAnnouncement: async (id: string, data: any) => {
        const response = await apiClient.put(`/announcements/${id}`, data);
        return response.data.data;
    },

    deleteAnnouncement: async (id: string) => {
        const response = await apiClient.delete(`/announcements/${id}`);
        return response.data.data;
    }
};
