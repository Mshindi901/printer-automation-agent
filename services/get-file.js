import api from "../config/api.js";
import fs from 'fs'
import path from "path";

export async function downloadingJob(job_id){
    const response = await api.get(`/download/agent/:${job_id}`, {
        responseType: 'arraybuffer'
    });

    const file_path = path.join('./temp',`${job_id}.pdf`);
    fs.writeFileSync(file_path, response.data.data);
    return file_path;
};