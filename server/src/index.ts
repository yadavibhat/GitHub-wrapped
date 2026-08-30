import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import wrappedRouter from './routes/wrapped.js';
import battleRouter from './routes/battle.js';
import crowdRouter from './routes/crowd.js';

// Load environment variables from the root .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const app = express();
const port = process.env.PORT || 3000;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: clientUrl,
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Mount sub-routers
app.use('/api', wrappedRouter);
app.use('/api', battleRouter);
app.use('/api', crowdRouter);

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log(`CORS allowed for client: ${clientUrl}`);
});
