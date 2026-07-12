import api from '../config/api.js'

export async function getPendingJobs() {
    const response = await api.get('/print-job/agent');
    return response.data.data;
};
