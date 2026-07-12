import fs from 'fs';

import {downloadingJob} from './get-file.js';
import {printDocument} from './print.service.js'

export async function processJobs(job){
    let file_path;
    file_path = await downloadingJob(job);
    await printDocument(file_path, printerName, job.copies);
}