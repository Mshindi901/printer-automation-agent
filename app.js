import express from 'express';
import dotenv from 'dotenv';
import {getPendingJobs} from './services/get-jobs.js'
import {processJobs} from './services/processJob.service.js'
dotenv.config()

const app = express();
app.use(express.json());
while(true){
    const jobs = await getPendingJobs();
    for(const job of jobs){
        await processJobs(job)
    };
    await new Promise(resolve => {
        setTimeout(resolve, 5000)
    })
}
app.listen(process.env.PORT, () => {
    console.log('Server is up and running')
});