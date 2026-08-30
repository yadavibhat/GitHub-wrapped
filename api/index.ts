import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import wrappedRouter from '../server/src/routes/wrapped.js';
import battleRouter from '../server/src/routes/battle.js';
import crowdRouter from '../server/src/routes/crowd.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Mount routes
app.use('/api', wrappedRouter);
app.use('/api', battleRouter);
app.use('/api', crowdRouter);

export default app;
