import { apiClient } from '../client';
import { User } from '@/contexts/AuthContext';

export const authService = {
    login: async (email: string, password: string) => {
        const response = await apiClient.post('/auth/login', { email, password });
        return response.data.data;
    },

    logout: async () => {
        await apiClient.post('/auth/logout');
    },

    getCurrentUser: async () => {
        const response = await apiClient.get('/auth/me');
        return response.data.data;
    },
};
