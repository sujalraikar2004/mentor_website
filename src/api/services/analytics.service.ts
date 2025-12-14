import { apiClient } from '../client';

export const analyticsService = {
    getKPIData: async () => {
        const response = await apiClient.get('/analytics/kpi');
        return response.data.data;
    },

    getTeamProgress: async () => {
        const response = await apiClient.get('/analytics/team-progress');
        return response.data.data;
    },

    getSubmissionAnalytics: async () => {
        const response = await apiClient.get('/analytics/submissions');
        return response.data.data;
    },

    getLeaderboard: async () => {
        const response = await apiClient.get('/analytics/leaderboard');
        return response.data.data;
    },

    getEngagementMetrics: async () => {
        const response = await apiClient.get('/analytics/engagement');
        return response.data.data;
    },

    getActivityFeed: async (params?: { type?: string; teamId?: string; limit?: number }) => {
        const response = await apiClient.get('/activities', { params });
        return response.data.data;
    }
};
