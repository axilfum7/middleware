import express from 'express';
import { config } from 'dotenv';
import { connectDB } from './config/db.js';
config();

import teamRouter from './router/team.router.js';
import errorHandle from './utils/error-handle.js';

const app = express();
const PORT = +process.env.PORT;

app.use(express.json());

await connectDB();

app.use('/team', teamRouter);

app.use(errorHandle);

app.listen(PORT, () => console.log('server running on port', PORT));
