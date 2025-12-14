import { apiClient } from '../client';
import { Team } from '@/data/mockData';

export const teamService = {
    getAllTeams: async (params?: { status?: string; mentor?: string; search?: string }) => {
        const response = await apiClient.get('/teams', { params });
        return response.data.data;
    },

    getTeamById: async (teamId: string) => {
        const response = await apiClient.get(`/teams/${teamId}`);
        return response.data.data;
    },

    createTeam: async (data: Partial<Team>) => {
        const response = await apiClient.post('/teams', data);
        return response.data.data;
    },

    updateTeam: async (teamId: string, data: Partial<Team>) => {
        const response = await apiClient.put(`/teams/${teamId}`, data);
        return response.data.data;
    },

    addMember: async (teamId: string, data: any) => {
        const response = await apiClient.post(`/teams/${teamId}/members`, data);
        return response.data.data;
    },

    removeMember: async (teamId: string, memberId: string) => {
        const response = await apiClient.delete(`/teams/${teamId}/members/${memberId}`);
        return response.data.data;
    },

    addTask: async (teamId: string, data: any) => {
        const response = await apiClient.post(`/teams/${teamId}/tasks`, data);
        return response.data.data;
    },

    addDailyLog: async (teamId: string, data: any) => {
        const response = await apiClient.post(`/teams/${teamId}/logs`, data);
        return response.data.data;
    }
};
