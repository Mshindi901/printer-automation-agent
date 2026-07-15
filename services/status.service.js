import api from '../config/api.js';

export async function downloading(jobId){
    await api.put(`print-job/downloading/:${jobId}`)
};

export async function printing(jobId){
    await api.put(`print-job/printing/:${jobId}`);
};

export async function completed(jobId){
    await api.put(`print-job/completed/:${jobId}`);
};

export async function failed(jobId){
    await api.put(`print-job/failed/:${jobId}`);
};