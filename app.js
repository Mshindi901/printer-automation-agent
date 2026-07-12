import express from 'express';
import dotenv from 'dotenv';

const app = express();
app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log('Server is up and running')
});