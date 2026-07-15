import fs from 'fs';

import {downloadingJob} from './get-file.js';
import {printDocument} from './print.service.js'
import { downloading, printing, completed, failed } from './status.service.js';

export async function processJobs(job){
    let file_path;
    try {
        file_path = await downloadingJob(job);
        await downloading(job.id)
        await printDocument(file_path, printerName, job.copies);
        await completed(job.id)
    } catch (error) {
        await failed(job.id)
        return null;
    } finally {
        if(file_path && fs.existsSync(file_path)){
            fs.unlinkSync(file_path);
        }
    }
}